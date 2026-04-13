System.register([], (function (exports) {
	'use strict';
	return {
		execute: (function () {

			class RangeBannerWidget {
			    constructor(widgetContext) {
			        this.widgetContext = widgetContext;
			        this.container = this.widgetContext.getElement();
			        this.apiUrl = this.widgetContext.getSettings().get("apiUrl") ||
			            "https://rangecount-652fcc1f20d9.herokuapp.com/api/banner";
			        this.init();
			    }
			    init() {
			        this.render();
			        this.loadData();
			        this.refreshInterval = window.setInterval(() => {
			            this.loadData();
			        }, 30000);
			    }
			    render() {
			        const html = `
			<div class="range-banner-widget">
				<style>
					.range-banner-widget {
						padding: 20px;
						font-family: 'Source Sans Pro', sans-serif;
					}
					.widget-header {
						margin-bottom: 20px;
						border-bottom: 2px solid #e0e0e0;
						padding-bottom: 10px;
					}
					.widget-title {
						font-size: 18px;
						font-weight: 600;
						color: #333;
						margin: 0;
					}
					.cards-grid {
						display: grid;
						grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
						gap: 15px;
						margin-bottom: 15px;
					}
					.metric-card {
						background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
						border-radius: 8px;
						padding: 20px;
						color: white;
						box-shadow: 0 4px 6px rgba(0,0,0,0.1);
						transition: transform 0.2s;
					}
					.metric-card:hover {
						transform: translateY(-2px);
						box-shadow: 0 6px 12px rgba(0,0,0,0.15);
					}
					.card-icon {
						font-size: 24px;
						margin-bottom: 10px;
					}
					.card-title {
						font-size: 14px;
						opacity: 0.9;
						margin-bottom: 15px;
						font-weight: 600;
					}
					.metric-row {
						display: flex;
						justify-content: space-between;
						margin-bottom: 8px;
						font-size: 13px;
					}
					.metric-label {
						opacity: 0.8;
					}
					.metric-value {
						font-weight: 700;
					}
					.progress-bar-container {
						margin-top: 15px;
						padding-top: 15px;
						border-top: 1px solid rgba(255,255,255,0.3);
					}
					.progress-label {
						display: flex;
						justify-content: space-between;
						margin-bottom: 8px;
						font-size: 12px;
					}
					.progress-bar {
						height: 20px;
						background: rgba(255,255,255,0.3);
						border-radius: 10px;
						overflow: hidden;
					}
					.progress-fill {
						height: 100%;
						background: white;
						display: flex;
						align-items: center;
						justify-content: center;
						font-size: 11px;
						font-weight: 700;
						color: #667eea;
						transition: width 0.5s ease;
					}
					.loading {
						text-align: center;
						padding: 40px;
						color: #666;
					}
					.error {
						background: #f8d7da;
						color: #721c24;
						padding: 15px;
						border-radius: 8px;
						border: 1px solid #f5c6cb;
					}
					.last-update {
						text-align: right;
						font-size: 11px;
						color: #999;
						margin-top: 10px;
					}
				</style>
				<div class="widget-header">
					<h3 class="widget-title">📊 Range Tamamlanma Durumu</h3>
				</div>
				<div id="widget-content">
					<div class="loading">⏳ Veriler yükleniyor...</div>
				</div>
			</div>
		`;
			        this.container.html(html);
			    }
			    loadData() {
			        const contentEl = this.container.find('#widget-content');
			        if (!contentEl.length)
			            return;
			        $.ajax({
			            url: this.apiUrl,
			            method: 'GET',
			            dataType: 'json',
			            success: (result) => {
			                if (result.success && result.data) {
			                    this.renderData(result.data);
			                }
			                else {
			                    this.renderError(result.message || 'API hatası');
			                }
			            },
			            error: (xhr) => {
			                this.renderError(`HTTP ${xhr.status}: ${xhr.statusText}`);
			            }
			        });
			    }
			    renderData(data) {
			        const contentEl = this.container.find('#widget-content');
			        if (!contentEl.length)
			            return;
			        const urunKategorisi = data.urunKategorisi;
			        const tema = data.tema;
			        const now = new Date().toLocaleString('tr-TR');
			        const html = `
			<div class="cards-grid">
				<div class="metric-card">
					<div class="card-icon">🏷️</div>
					<div class="card-title">Ürün Kategorisi</div>
					<div class="metric-row">
						<span class="metric-label">Plan Opt</span>
						<span class="metric-value">${this.formatNumber(urunKategorisi.toplamPOpt)}</span>
					</div>
					<div class="metric-row">
						<span class="metric-label">Gerçekleşen</span>
						<span class="metric-value">${this.formatNumber(urunKategorisi.toplamGOpt)}</span>
					</div>
					<div class="metric-row">
						<span class="metric-label">Fark</span>
						<span class="metric-value">${urunKategorisi.fark > 0 ? '+' : ''}${this.formatNumber(urunKategorisi.fark)}</span>
					</div>
					<div class="progress-bar-container">
						<div class="progress-label">
							<span>Tamamlanma</span>
							<span>${urunKategorisi.tamamlanmaOrani}</span>
						</div>
						<div class="progress-bar">
							<div class="progress-fill" style="width: ${urunKategorisi.tamamlanmaOrani}">
								${urunKategorisi.tamamlanmaOrani}
							</div>
						</div>
					</div>
				</div>
				<div class="metric-card" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
					<div class="card-icon">🎨</div>
					<div class="card-title">Tema</div>
					<div class="metric-row">
						<span class="metric-label">Plan Opt</span>
						<span class="metric-value">${this.formatNumber(tema.toplamPOpt)}</span>
					</div>
					<div class="metric-row">
						<span class="metric-label">Gerçekleşen</span>
						<span class="metric-value">${this.formatNumber(tema.toplamGOpt)}</span>
					</div>
					<div class="metric-row">
						<span class="metric-label">Fark</span>
						<span class="metric-value">${tema.fark > 0 ? '+' : ''}${this.formatNumber(tema.fark)}</span>
					</div>
					<div class="progress-bar-container">
						<div class="progress-label">
							<span>Tamamlanma</span>
							<span>${tema.tamamlanmaOrani}</span>
						</div>
						<div class="progress-bar">
							<div class="progress-fill" style="width: ${tema.tamamlanmaOrani}">
								${tema.tamamlanmaOrani}
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="last-update">Son güncelleme: ${now}</div>
		`;
			        contentEl.html(html);
			    }
			    renderError(message) {
			        const contentEl = this.container.find('#widget-content');
			        if (!contentEl.length)
			            return;
			        const html = `
			<div class="error">
				<strong>⚠️ Hata:</strong> ${message}
			</div>
		`;
			        contentEl.html(html);
			    }
			    formatNumber(num) {
			        return num.toLocaleString('tr-TR');
			    }
			    dispose() {
			        if (this.refreshInterval) {
			            window.clearInterval(this.refreshInterval);
			        }
			    }
			    settingsSaved() {
			        this.apiUrl = this.widgetContext.getSettings().get("apiUrl") || this.apiUrl;
			        this.loadData();
			    }
			}
			const widgetFactory = exports("widgetFactory", (context) => {
			    return new RangeBannerWidget(context);
			});

		})
	};
}));
