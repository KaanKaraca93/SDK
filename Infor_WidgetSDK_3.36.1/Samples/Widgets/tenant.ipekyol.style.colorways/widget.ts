import { IWidgetContext, IWidgetInstance, Log } from "lime";

interface StyleColorway {
    Code: string;
    Name: string;
    StyleColorwayId: number;
    HexValue: string;
}

interface StyleData {
    StyleId: number;
    StyleCode: string;
    Name: string;
    Description: string;
    StyleColorways: StyleColorway[];
}

interface ContextEntity {
    entityType: string;
    moduleId?: string;
    id1?: string;
    id2?: number;
}

interface ContextMessage {
    entities: ContextEntity[];
}

class StyleColorwaysWidget implements IWidgetInstance {
    private currentStyleId: number | null = null;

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
    
    // Optional interface method
    settingsSaved() {
        // Widget'ın settings'i yok ama interface için gerekli olabilir
    }

    private async onContextChanged(contextData: ContextMessage) {
        try {
            if (!contextData || !contextData.entities) {
                this.render('empty');
                return;
            }
            
            // CSPLMF_ContextMessage entity'sini bul
            const contextMessage = contextData.entities.find(
                (e: ContextEntity) => e.entityType === 'CSPLMF_ContextMessage'
            );
            
            if (!contextMessage || !contextMessage.moduleId) {
                this.render('empty');
                return;
            }
            
            const styleId = parseInt(contextMessage.moduleId);
            
            // Aynı style için tekrar yükleme yapma
            if (this.currentStyleId === styleId) {
                return;
            }
            
            this.currentStyleId = styleId;
            await this.loadStyleColorways(styleId);
            
        } catch (error) {
            Log.error('[StyleColorways] Context error: ' + JSON.stringify(error));
            this.render('error', 'Context okuma hatası');
        }
    }

    private async loadStyleColorways(styleId: number) {
        this.render('loading');
        
        try {
            // ION API çağrısı
            const request = {
                method: "GET",
                url: `/FASHIONPLM/odata2/api/odata2/Style?$filter=StyleId eq ${styleId}&$expand=stylecolorways`,
                cache: false
            };
            
            this.widgetContext.executeIonApiAsync(request).subscribe(
                (response: any) => {
                    if (response && response.data && response.data.value && response.data.value.length > 0) {
                        const styleData: StyleData = response.data.value[0];
                        this.renderColorways(styleData);
                    } else {
                        this.render('error', 'Style bulunamadı');
                    }
                },
                (error: any) => {
                    Log.error('[StyleColorways] API error: ' + JSON.stringify(error));
                    this.render('error', 'Veri yüklenirken hata oluştu: ' + (error.message || 'Bilinmeyen hata'));
                }
            );
            
        } catch (error: any) {
            Log.error('[StyleColorways] Load error: ' + JSON.stringify(error));
            this.render('error', 'İstek gönderilirken hata oluştu');
        }
    }

    private renderColorways(styleData: StyleData) {
        const colorways = styleData.StyleColorways || [];
        
        if (colorways.length === 0) {
            this.render('empty', 'Bu style için colorway bulunamadı');
            return;
        }
        
        let html = `
            <div class="colorways-widget">
                <div class="widget-header">
                    <h4 class="style-title">${this.escapeHtml(styleData.StyleCode)} - ${this.escapeHtml(styleData.Name)}</h4>
                    <span class="colorway-count">${colorways.length} Colorway</span>
                </div>
                <div class="colorways-list">
        `;
        
        colorways.forEach((colorway: StyleColorway) => {
            const hexColor = colorway.HexValue || '#cccccc';
            html += `
                <div class="colorway-item">
                    <div class="color-preview" style="background-color: ${hexColor};" title="${hexColor}"></div>
                    <div class="colorway-info">
                        <div class="colorway-code">${this.escapeHtml(colorway.Code)}</div>
                        <div class="colorway-name">${this.escapeHtml(colorway.Name)}</div>
                    </div>
                </div>
            `;
        });
        
        html += `
                </div>
            </div>
        `;
        
        this.widgetContext.getElement().html(html);
        this.applyStyles();
    }

    private render(state: 'loading' | 'empty' | 'error', message?: string) {
        let html = '';
        
        switch (state) {
            case 'loading':
                html = `
                    <div class="colorways-widget">
                        <div class="state-message loading">
                            <div class="spinner"></div>
                            <p>Yükleniyor...</p>
                        </div>
                    </div>
                `;
                break;
                
            case 'empty':
                html = `
                    <div class="colorways-widget">
                        <div class="state-message empty">
                            <p>📋 ${message || 'Lütfen listeden bir style seçin'}</p>
                        </div>
                    </div>
                `;
                break;
                
            case 'error':
                html = `
                    <div class="colorways-widget">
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
        // Styles inline olarak eklenecek
        const styles = `
            <style>
                .colorways-widget {
                    font-family: 'Source Sans Pro', Arial, sans-serif;
                    padding: 16px;
                    height: 100%;
                    overflow-y: auto;
                }
                
                .widget-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-bottom: 12px;
                    margin-bottom: 16px;
                    border-bottom: 2px solid #e1e4e8;
                }
                
                .style-title {
                    margin: 0;
                    font-size: 16px;
                    font-weight: 600;
                    color: #2c3e50;
                }
                
                .colorway-count {
                    font-size: 12px;
                    color: #6c757d;
                    background: #f8f9fa;
                    padding: 4px 8px;
                    border-radius: 4px;
                }
                
                .colorways-list {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                    gap: 12px;
                }
                
                .colorway-item {
                    display: flex;
                    align-items: center;
                    padding: 12px;
                    background: #ffffff;
                    border: 1px solid #e1e4e8;
                    border-radius: 6px;
                    transition: all 0.2s ease;
                }
                
                .colorway-item:hover {
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                    transform: translateY(-2px);
                    border-color: #1D7FF0;
                }
                
                .color-preview {
                    width: 40px;
                    height: 40px;
                    border-radius: 4px;
                    margin-right: 12px;
                    border: 2px solid #e1e4e8;
                    flex-shrink: 0;
                }
                
                .colorway-info {
                    flex: 1;
                    min-width: 0;
                }
                
                .colorway-code {
                    font-size: 14px;
                    font-weight: 600;
                    color: #2c3e50;
                    margin-bottom: 4px;
                }
                
                .colorway-name {
                    font-size: 12px;
                    color: #6c757d;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                
                .state-message {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 40px 20px;
                    text-align: center;
                    min-height: 200px;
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
                    margin-top: 16px;
                }
                
                .spinner {
                    width: 40px;
                    height: 40px;
                    border: 4px solid #f3f3f3;
                    border-top: 4px solid #1D7FF0;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }
                
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                
                @media (max-width: 768px) {
                    .colorways-list {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
        `;
        
        // Style tag'i ekle (sadece bir kez)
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
    const widget = new StyleColorwaysWidget(context);
    return widget;
};
