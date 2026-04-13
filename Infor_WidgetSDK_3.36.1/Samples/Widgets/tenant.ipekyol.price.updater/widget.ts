import { IWidgetContext, IWidgetInstance, Log } from "lime";

interface MarketField3 {
    Id: number;
    Code: string;
    Name: string;
}

interface StyleData {
    StyleId: number;
    StyleCode: string;
    Name: string;
    MarketField3: MarketField3;
    FreeField4: string;
}

interface ContextEntity {
    entityType: string;
    moduleId?: string;
}

interface ContextMessage {
    entities: ContextEntity[];
}

class StylePriceCalculatorWidget implements IWidgetInstance {
    private currentStyleId: number | null = null;
    private currentStyleData: StyleData | null = null;
    private calculatedPrice: number | null = null;

    constructor(private widgetContext: IWidgetContext) {
        // İlk render
        this.render('empty');
        
        // Context messages dinle (business context)
        this.widgetContext.receive("inforBusinessContext").subscribe(
            (contextData: any) => {
                this.onContextChanged(contextData);
            }
        );
    }
    
    settingsSaved() {
        // Interface requirement
    }

    private async onContextChanged(contextData: ContextMessage) {
        try {
            if (!contextData || !contextData.entities) {
                this.render('empty');
                return;
            }
            
            const contextMessage = contextData.entities.find(
                (e: ContextEntity) => e.entityType === 'CSPLMF_ContextMessage'
            );
            
            if (!contextMessage || !contextMessage.moduleId) {
                this.render('empty');
                return;
            }
            
            const styleId = parseInt(contextMessage.moduleId);
            
            if (this.currentStyleId === styleId) {
                return;
            }
            
            this.currentStyleId = styleId;
            await this.loadStyleData(styleId);
            
        } catch (error) {
            Log.error('[PriceCalculator] Context error: ' + JSON.stringify(error));
            this.render('error', 'Context okuma hatası');
        }
    }

    private async loadStyleData(styleId: number) {
        this.render('loading');
        
        try {
            const request = {
                method: "GET",
                url: `/FASHIONPLM/odata2/api/odata2/Style?$filter=StyleId eq ${styleId}&$expand=MarketField3`,
                cache: false
            };
            
            this.widgetContext.executeIonApiAsync(request).subscribe(
                (response: any) => {
                    if (response && response.data && response.data.value && response.data.value.length > 0) {
                        this.currentStyleData = response.data.value[0];
                        this.renderForm();
                    } else {
                        this.render('error', 'Style bulunamadı');
                    }
                },
                (error: any) => {
                    Log.error('[PriceCalculator] API error: ' + JSON.stringify(error));
                    this.render('error', 'Veri yüklenirken hata: ' + (error.message || 'Bilinmeyen hata'));
                }
            );
            
        } catch (error: any) {
            Log.error('[PriceCalculator] Load error: ' + JSON.stringify(error));
            this.render('error', 'İstek hatası');
        }
    }

    private renderForm() {
        if (!this.currentStyleData) {
            return;
        }

        const style = this.currentStyleData;
        const psf = style.MarketField3 ? style.MarketField3.Code : 'N/A';
        const currentPrice = style.FreeField4 || '-';
        
        let html = `
            <div class="price-calculator-widget">
                <div class="form-container">
                    <div class="compact-header">
                        <strong>${this.escapeHtml(style.StyleCode)}</strong>
                        <span class="psf-badge">PSF: ${this.escapeHtml(psf)}</span>
                    </div>
                    
                    <div class="input-full">
                        <label class="label">Markup (%):</label>
                        <input 
                            type="number" 
                            id="markup-input" 
                            class="input-field" 
                            placeholder="Örn: 10"
                            min="0" 
                            step="0.01"
                        />
                    </div>
                    
                    <div class="result-box">
                        <div class="price-display">
                            <span class="price-label">Önerilen Fiyat:</span>
                            <span class="price-value" id="suggested-price">-</span>
                        </div>
                        <button id="save-btn" class="btn-primary" type="button" disabled>
                            <span>Kaydet (FreeField4)</span>
                        </button>
                    </div>
                    
                    <div id="message-area" class="message-area"></div>
                </div>
            </div>
        `;
        
        this.widgetContext.getElement().html(html);
        this.applyStyles();
        this.attachEventHandlers();
    }

    private attachEventHandlers() {
        const $element = this.widgetContext.getElement();
        
        // Otomatik hesaplama - her input değişiminde
        $element.find('#markup-input').on('input', () => {
            this.calculatePrice();
        });
        
        // Kaydet butonu
        $element.find('#save-btn').on('click', () => {
            this.savePrice();
        });
    }

    private calculatePrice() {
        const $element = this.widgetContext.getElement();
        const markupInput = $element.find('#markup-input').val() as string;
        const $messageArea = $element.find('#message-area');
        
        // Boşsa temizle
        if (!markupInput || markupInput.trim() === '') {
            $element.find('#suggested-price').text('-');
            $element.find('#save-btn').prop('disabled', true);
            $messageArea.empty();
            this.calculatedPrice = null;
            return;
        }
        
        const markup = parseFloat(markupInput);
        
        if (isNaN(markup) || markup < 0) {
            $element.find('#suggested-price').text('-');
            $element.find('#save-btn').prop('disabled', true);
            $messageArea.html('<div class="message error">⚠️ Geçerli bir markup değeri girin</div>');
            this.calculatedPrice = null;
            return;
        }
        
        if (!this.currentStyleData || !this.currentStyleData.MarketField3) {
            $element.find('#suggested-price').text('-');
            $element.find('#save-btn').prop('disabled', true);
            $messageArea.html('<div class="message error">⚠️ PSF bilgisi bulunamadı</div>');
            this.calculatedPrice = null;
            return;
        }
        
        const psf = parseFloat(this.currentStyleData.MarketField3.Code);
        
        if (isNaN(psf)) {
            $element.find('#suggested-price').text('-');
            $element.find('#save-btn').prop('disabled', true);
            $messageArea.html('<div class="message error">⚠️ PSF değeri sayısal değil</div>');
            this.calculatedPrice = null;
            return;
        }
        
        // Hesaplama: PSF * (1 + Markup/100)
        this.calculatedPrice = psf * (1 + markup / 100);
        
        // Sonucu göster
        $element.find('#suggested-price').text(this.calculatedPrice.toFixed(2));
        $element.find('#save-btn').prop('disabled', false);
        $messageArea.empty();
    }

    private async savePrice() {
        if (!this.calculatedPrice || !this.currentStyleData) {
            return;
        }
        
        const $element = this.widgetContext.getElement();
        const $messageArea = $element.find('#message-area');
        const $saveBtn = $element.find('#save-btn');
        
        $saveBtn.prop('disabled', true).text('⏳ Kaydediliyor...');
        
        try {
            const request = {
                method: "PATCH",
                url: `/FASHIONPLM/odata2/api/odata2/STYLE(${this.currentStyleData.StyleId})`,
                cache: false,
                headers: {
                    'Content-Type': 'application/json'
                },
                data: {
                    FreeField4: this.calculatedPrice.toFixed(2)
                }
            };
            
            this.widgetContext.executeIonApiAsync(request).subscribe(
                (response: any) => {
                    $saveBtn.prop('disabled', false).text('✅ Kaydet (FreeField4\'e Yaz)');
                    $messageArea.html('<div class="message success">✅ Fiyat başarıyla kaydedildi!</div>');
                    
                    // Verileri yenile
                    if (this.currentStyleId) {
                        setTimeout(() => {
                            this.loadStyleData(this.currentStyleId!);
                        }, 1000);
                    }
                },
                (error: any) => {
                    Log.error('[PriceCalculator] Save error: ' + JSON.stringify(error));
                    $saveBtn.prop('disabled', false).text('✅ Kaydet (FreeField4\'e Yaz)');
                    $messageArea.html('<div class="message error">❌ Kaydetme hatası: ' + (error.message || 'Bilinmeyen hata') + '</div>');
                }
            );
            
        } catch (error: any) {
            Log.error('[PriceCalculator] Save exception: ' + JSON.stringify(error));
            $saveBtn.prop('disabled', false).text('✅ Kaydet (FreeField4\'e Yaz)');
            $messageArea.html('<div class="message error">❌ İstek hatası</div>');
        }
    }

    private render(state: 'loading' | 'empty' | 'error', message?: string) {
        let html = '';
        
        switch (state) {
            case 'loading':
                html = `
                    <div class="price-calculator-widget">
                        <div class="state-message loading">
                            <div class="spinner"></div>
                            <p>Yükleniyor...</p>
                        </div>
                    </div>
                `;
                break;
                
            case 'empty':
                html = `
                    <div class="price-calculator-widget">
                        <div class="state-message empty">
                            <p>📋 ${message || 'Lütfen listeden bir style seçin'}</p>
                        </div>
                    </div>
                `;
                break;
                
            case 'error':
                html = `
                    <div class="price-calculator-widget">
                        <div class="state-message error">
                            <p>❌ ${message || 'Hata oluştu'}</p>
                        </div>
                    </div>
                `;
                break;
        }
        
        this.widgetContext.getElement().html(html);
        this.applyStyles();
    }

    private applyStyles() {
        const styles = `
            <style>
                .price-calculator-widget {
                    font-family: 'Source Sans Pro', Arial, sans-serif;
                    padding: 15px;
                    background: #f8f9fa;
                }
                
                .form-container {
                    background: white;
                    border-radius: 8px;
                    padding: 15px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                
                .compact-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 12px;
                    padding-bottom: 12px;
                    border-bottom: 2px solid #1D7FF0;
                }
                
                .compact-header strong {
                    font-size: 14px;
                    color: #2c3e50;
                }
                
                .psf-badge {
                    background: #e3f2fd;
                    padding: 4px 10px;
                    border-radius: 4px;
                    color: #1976d2;
                    font-size: 13px;
                    font-weight: 600;
                }
                
                .input-full {
                    margin-bottom: 12px;
                }
                
                .label,
                .input-full label {
                    display: block;
                    margin-bottom: 6px;
                    font-size: 13px;
                    font-weight: 500;
                    color: #2c3e50;
                }
                
                .input-field,
                .markup-input {
                    width: 100%;
                    padding: 8px 10px;
                    border: 1px solid #bbb;
                    border-radius: 2px;
                    font-size: 14px;
                    box-sizing: border-box;
                    font-family: 'Source Sans Pro', Arial, sans-serif;
                }
                
                .input-field:focus,
                .markup-input:focus {
                    outline: none;
                    border-color: #2578a9;
                }
                
                .btn-primary,
                .btn,
                .btn-save {
                    display: inline-block;
                    width: 100%;
                    padding: 9px 20px;
                    margin: 0;
                    background-color: #2578a9;
                    border: 1px solid #2578a9;
                    border-radius: 2px;
                    color: #ffffff;
                    font-size: 14px;
                    font-weight: 600;
                    text-align: center;
                    cursor: pointer;
                    transition: background-color 300ms cubic-bezier(0.17, 0.04, 0.03, 0.94);
                    box-sizing: border-box;
                }
                
                .btn-primary:hover:not(:disabled),
                .btn:hover:not(:disabled),
                .btn-save:hover:not(:disabled) {
                    background-color: #1d5f8a;
                    border-color: #1d5f8a;
                }
                
                .btn-primary:disabled,
                .btn:disabled,
                .btn-save:disabled {
                    background-color: #bbb;
                    border-color: #bbb;
                    cursor: not-allowed;
                    opacity: 0.6;
                }
                
                .btn-primary span,
                .btn span,
                .btn-save span {
                    display: inline-block;
                    vertical-align: middle;
                }
                
                .result-box {
                    background: #f0f8f0;
                    border: 2px solid #c3e6cb;
                    border-radius: 6px;
                    padding: 12px;
                    margin-bottom: 12px;
                }
                
                .price-display {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 10px;
                }
                
                .price-label {
                    font-size: 13px;
                    color: #2c3e50;
                    font-weight: 500;
                }
                
                .price-value {
                    font-size: 20px;
                    font-weight: 700;
                    color: #2e7d32;
                }
                
                .btn-save {
                    background: #28a745;
                    color: white;
                    width: 100%;
                }
                
                .btn-save:hover:not(:disabled) {
                    background: #218838;
                }
                
                .message-area {
                    margin-top: 10px;
                }
                
                .message {
                    padding: 8px 10px;
                    border-radius: 4px;
                    font-size: 13px;
                }
                
                .message.success {
                    background: #d4edda;
                    color: #155724;
                    border: 1px solid #c3e6cb;
                }
                
                .message.error {
                    background: #f8d7da;
                    color: #721c24;
                    border: 1px solid #f5c6cb;
                }
                
                .state-message {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 30px 15px;
                    text-align: center;
                }
                
                .state-message p {
                    margin: 0;
                    font-size: 14px;
                    color: #6c757d;
                }
                
                .state-message.error p {
                    color: #dc3545;
                }
                
                .state-message.loading p {
                    margin-top: 12px;
                }
                
                .spinner {
                    width: 30px;
                    height: 30px;
                    border: 3px solid #f3f3f3;
                    border-top: 3px solid #1D7FF0;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }
                
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            </style>
        `;
        
        if (!this.widgetContext.getElement().find('style').length) {
            this.widgetContext.getElement().prepend(styles);
        }
    }

    private escapeHtml(text: string): string {
        const div = document.createElement('div');
        div.textContent = text || '';
        return div.innerHTML;
    }
}

export const widgetFactory = (context: IWidgetContext): IWidgetInstance => {
    return new StylePriceCalculatorWidget(context);
};
