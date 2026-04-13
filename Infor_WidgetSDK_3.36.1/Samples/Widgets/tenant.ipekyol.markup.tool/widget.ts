import { IWidgetContext, IWidgetInstance, Log } from "lime";

class SimpleTestWidget implements IWidgetInstance {
    constructor(private widgetContext: IWidgetContext) {
        this.render();
    }
    
    settingsSaved() {}

    private render() {
        const html = `
            <div style="padding: 20px; background: white;">
                <h3>Test Widget</h3>
                <p>PSF: 2599</p>
                <input type="text" id="test-input" style="width: 100%; padding: 10px; margin: 10px 0; font-size: 14px;" placeholder="Markup girin">
                <p>Önerilen: <strong id="result">-</strong></p>
                <button id="save-btn" style="width: 100%; padding: 12px; background: #2578a9; color: white; border: none; font-size: 16px; cursor: pointer;">
                    KAYDET BUTONU
                </button>
            </div>
        `;
        
        this.widgetContext.getElement().html(html);
        
        // Event
        this.widgetContext.getElement().find('#test-input').on('input', (e: any) => {
            const val = parseFloat(e.target.value);
            if (!isNaN(val)) {
                const result = 2599 * (1 + val/100);
                this.widgetContext.getElement().find('#result').text(result.toFixed(2));
            }
        });
        
        this.widgetContext.getElement().find('#save-btn').on('click', () => {
            alert('Kaydet butonu çalıştı!');
        });
    }
}

export const widgetFactory = (context: IWidgetContext): IWidgetInstance => {
    return new SimpleTestWidget(context);
};
