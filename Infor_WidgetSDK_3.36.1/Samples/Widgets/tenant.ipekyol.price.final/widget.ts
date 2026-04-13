import { IWidgetContext, IWidgetInstance, Log } from "lime";

interface MarketField3 {
    Code: string;
    Name: string;
}

interface StyleData {
    StyleId: number;
    StyleCode: string;
    Name: string;
    MarketField3: MarketField3;
}

interface ContextEntity {
    entityType: string;
    moduleId?: string;
}

interface ContextMessage {
    entities: ContextEntity[];
}

class PriceCalculatorWidget implements IWidgetInstance {
    private currentStyleId: number | null = null;
    private currentStyleData: StyleData | null = null;

    constructor(private widgetContext: IWidgetContext) {
        this.renderEmpty();
        
        // Context dinle
        this.widgetContext.receive("inforBusinessContext").subscribe(
            (contextData: any) => {
                this.onContextChanged(contextData);
            }
        );
    }
    
    settingsSaved() {}

    private async onContextChanged(contextData: ContextMessage) {
        try {
            if (!contextData || !contextData.entities) {
                this.renderEmpty();
                return;
            }
            
            const contextMessage = contextData.entities.find(
                (e: ContextEntity) => e.entityType === 'CSPLMF_ContextMessage'
            );
            
            if (!contextMessage || !contextMessage.moduleId) {
                this.renderEmpty();
                return;
            }
            
            const styleId = parseInt(contextMessage.moduleId);
            
            if (this.currentStyleId === styleId) {
                return;
            }
            
            this.currentStyleId = styleId;
            this.loadStyleData(styleId);
            
        } catch (error) {
            Log.error('[PriceCalc] Context error: ' + JSON.stringify(error));
        }
    }

    private loadStyleData(styleId: number) {
        this.renderLoading();
        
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
                    this.renderError('Style bulunamadı');
                }
            },
            (error: any) => {
                Log.error('[PriceCalc] API error: ' + JSON.stringify(error));
                this.renderError('API hatası');
            }
        );
    }

    private renderEmpty() {
        const html = `
            <div style="padding: 20px; text-align: center; color: #666;">
                📋 Lütfen bir style seçin
            </div>
        `;
        this.widgetContext.getElement().html(html);
    }

    private renderLoading() {
        const html = `
            <div style="padding: 20px; text-align: center; color: #666;">
                ⏳ Yükleniyor...
            </div>
        `;
        this.widgetContext.getElement().html(html);
    }

    private renderError(msg: string) {
        const html = `
            <div style="padding: 20px; text-align: center; color: #d32f2f;">
                ❌ ${msg}
            </div>
        `;
        this.widgetContext.getElement().html(html);
    }

    private renderForm() {
        if (!this.currentStyleData) return;
        
        const psf = this.currentStyleData.MarketField3 ? this.currentStyleData.MarketField3.Code : 'N/A';
        
        const html = `
            <div style="padding: 15px; background: white;">
                <div style="margin-bottom: 10px; padding-bottom: 10px; border-bottom: 2px solid #2578a9;">
                    <strong style="font-size: 14px;">${this.escapeHtml(this.currentStyleData.StyleCode)}</strong>
                    <span style="float: right; background: #e3f2fd; padding: 4px 8px; border-radius: 4px; font-size: 12px;">PSF: ${this.escapeHtml(psf)}</span>
                    <div style="clear: both;"></div>
                </div>
                
                <div style="margin-bottom: 10px;">
                    <label style="display: block; margin-bottom: 5px; font-size: 13px; font-weight: 500;">Markup (%):</label>
                    <input 
                        type="number" 
                        id="markup-input" 
                        style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; font-size: 14px; box-sizing: border-box;" 
                        placeholder="Örn: 10"
                        min="0" 
                        step="0.01"
                    />
                </div>
                
                <div style="background: #f0f8f0; border: 2px solid #c3e6cb; border-radius: 6px; padding: 12px; margin-bottom: 10px;">
                    <div style="margin-bottom: 10px;">
                        <span style="font-size: 13px; color: #2c3e50;">Önerilen Fiyat:</span>
                        <strong id="calculated-price" style="float: right; font-size: 20px; color: #2e7d32;">-</strong>
                        <div style="clear: both;"></div>
                    </div>
                    <button 
                        id="save-btn" 
                        style="width: 100%; padding: 10px; background: #2578a9; color: white; border: none; border-radius: 4px; font-size: 14px; font-weight: 600; cursor: pointer;" 
                        disabled
                    >
                        Kaydet (FreeField4)
                    </button>
                </div>
                
                <div id="message" style="padding: 8px; border-radius: 4px; font-size: 13px; display: none;"></div>
            </div>
        `;
        
        this.widgetContext.getElement().html(html);
        this.attachEvents();
    }

    private attachEvents() {
        const $element = this.widgetContext.getElement();
        
        // Otomatik hesaplama
        $element.find('#markup-input').on('input', () => {
            this.calculate();
        });
        
        // Kaydet
        $element.find('#save-btn').on('click', () => {
            this.savePrice();
        });
    }

    private calculate() {
        const $element = this.widgetContext.getElement();
        const markupVal = $element.find('#markup-input').val() as string;
        const $priceDisplay = $element.find('#calculated-price');
        const $saveBtn = $element.find('#save-btn');
        const $message = $element.find('#message');
        
        if (!markupVal || markupVal.trim() === '') {
            $priceDisplay.text('-');
            $saveBtn.prop('disabled', true);
            $message.hide();
            return;
        }
        
        const markup = parseFloat(markupVal);
        
        if (isNaN(markup) || markup < 0) {
            $priceDisplay.text('-');
            $saveBtn.prop('disabled', true);
            $message.show().html('⚠️ Geçerli bir değer girin').css({background: '#f8d7da', color: '#721c24'});
            return;
        }
        
        if (!this.currentStyleData || !this.currentStyleData.MarketField3) {
            $priceDisplay.text('-');
            $saveBtn.prop('disabled', true);
            return;
        }
        
        const psf = parseFloat(this.currentStyleData.MarketField3.Code);
        
        if (isNaN(psf)) {
            $priceDisplay.text('-');
            $saveBtn.prop('disabled', true);
            return;
        }
        
        // Hesapla
        const result = psf * (1 + markup / 100);
        $priceDisplay.text(result.toFixed(2));
        $saveBtn.prop('disabled', false).css('background', '#2578a9');
        $message.hide();
    }

    private savePrice() {
        const $element = this.widgetContext.getElement();
        const calculatedPrice = $element.find('#calculated-price').text();
        const $saveBtn = $element.find('#save-btn');
        const $message = $element.find('#message');
        
        if (!this.currentStyleData || calculatedPrice === '-') return;
        
        $saveBtn.prop('disabled', true).text('Kaydediliyor...');
        
        const request = {
            method: "PATCH",
            url: `/FASHIONPLM/odata2/api/odata2/STYLE(${this.currentStyleData.StyleId})`,
            cache: false,
            headers: {
                'Content-Type': 'application/json'
            },
            data: {
                FreeField4: calculatedPrice
            }
        };
        
        this.widgetContext.executeIonApiAsync(request).subscribe(
            (response: any) => {
                $saveBtn.prop('disabled', false).text('Kaydet (FreeField4)');
                $message.show().html('✅ Başarıyla kaydedildi!').css({background: '#d4edda', color: '#155724'});
                
                // Yenile
                setTimeout(() => {
                    if (this.currentStyleId) {
                        this.loadStyleData(this.currentStyleId);
                    }
                }, 1500);
            },
            (error: any) => {
                Log.error('[PriceCalc] Save error: ' + JSON.stringify(error));
                $saveBtn.prop('disabled', false).text('Kaydet (FreeField4)');
                $message.show().html('❌ Kaydetme hatası').css({background: '#f8d7da', color: '#721c24'});
            }
        );
    }

    private escapeHtml(text: string): string {
        const div = document.createElement('div');
        div.textContent = text || '';
        return div.innerHTML;
    }
}

export const widgetFactory = (context: IWidgetContext): IWidgetInstance => {
    return new PriceCalculatorWidget(context);
};
