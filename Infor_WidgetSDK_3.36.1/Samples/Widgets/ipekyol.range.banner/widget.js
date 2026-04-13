/**
 * Ipekyol Range Banner Widget
 * Infor Homepages Native Widget (No SDK Required)
 */

(function() {
  'use strict';

  // Widget Factory Function
  window.widgetFactory = function(context) {
    return new RangeBannerWidget(context);
  };

  function RangeBannerWidget(context) {
    this.context = context;
    this.container = context.container;
    this.apiUrl = (context.settings && context.settings.apiUrl) || 
      'https://rangecount-652fcc1f20d9.herokuapp.com/api/banner';
    this.refreshInterval = null;
    
    this.init();
  }

  RangeBannerWidget.prototype.init = function() {
    this.render();
    this.loadData();
    
    // Auto refresh every 30 seconds
    var self = this;
    this.refreshInterval = setInterval(function() {
      self.loadData();
    }, 30000);
  };

  RangeBannerWidget.prototype.render = function() {
    this.container.innerHTML = 
      '<div class="range-banner-widget">' +
        '<style>' +
          '.range-banner-widget { padding: 20px; font-family: "Source Sans Pro", sans-serif; }' +
          '.widget-header { margin-bottom: 20px; border-bottom: 2px solid #e0e0e0; padding-bottom: 10px; }' +
          '.widget-title { font-size: 18px; font-weight: 600; color: #333; margin: 0; }' +
          '.cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px; margin-bottom: 15px; }' +
          '.metric-card { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; padding: 20px; color: white; box-shadow: 0 4px 6px rgba(0,0,0,0.1); transition: transform 0.2s; }' +
          '.metric-card:hover { transform: translateY(-2px); box-shadow: 0 6px 12px rgba(0,0,0,0.15); }' +
          '.card-icon { font-size: 24px; margin-bottom: 10px; }' +
          '.card-title { font-size: 14px; opacity: 0.9; margin-bottom: 15px; font-weight: 600; }' +
          '.metric-row { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 13px; }' +
          '.metric-label { opacity: 0.8; }' +
          '.metric-value { font-weight: 700; }' +
          '.progress-bar-container { margin-top: 15px; padding-top: 15px; border-top: 1px solid rgba(255,255,255,0.3); }' +
          '.progress-label { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 12px; }' +
          '.progress-bar { height: 20px; background: rgba(255,255,255,0.3); border-radius: 10px; overflow: hidden; }' +
          '.progress-fill { height: 100%; background: white; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: #667eea; transition: width 0.5s ease; }' +
          '.loading { text-align: center; padding: 40px; color: #666; }' +
          '.error { background: #f8d7da; color: #721c24; padding: 15px; border-radius: 8px; border: 1px solid #f5c6cb; }' +
          '.last-update { text-align: right; font-size: 11px; color: #999; margin-top: 10px; }' +
        '</style>' +
        '<div class="widget-header">' +
          '<h3 class="widget-title">📊 Range Tamamlanma Durumu</h3>' +
        '</div>' +
        '<div id="widget-content">' +
          '<div class="loading">⏳ Veriler yükleniyor...</div>' +
        '</div>' +
      '</div>';
  };

  RangeBannerWidget.prototype.loadData = function() {
    var self = this;
    var contentEl = this.container.querySelector('#widget-content');
    if (!contentEl) return;

    fetch(this.apiUrl)
      .then(function(response) {
        if (!response.ok) {
          throw new Error('HTTP ' + response.status + ': ' + response.statusText);
        }
        return response.json();
      })
      .then(function(result) {
        if (result.success && result.data) {
          self.renderData(result.data);
        } else {
          throw new Error(result.message || 'API hatası');
        }
      })
      .catch(function(error) {
        self.renderError(error.message);
      });
  };

  RangeBannerWidget.prototype.renderData = function(data) {
    var contentEl = this.container.querySelector('#widget-content');
    if (!contentEl) return;

    var urunKategorisi = data.urunKategorisi;
    var tema = data.tema;
    var now = new Date().toLocaleString('tr-TR');

    contentEl.innerHTML = 
      '<div class="cards-grid">' +
        '<div class="metric-card">' +
          '<div class="card-icon">🏷️</div>' +
          '<div class="card-title">Ürün Kategorisi</div>' +
          '<div class="metric-row">' +
            '<span class="metric-label">Plan Opt</span>' +
            '<span class="metric-value">' + urunKategorisi.toplamPOpt.toLocaleString('tr-TR') + '</span>' +
          '</div>' +
          '<div class="metric-row">' +
            '<span class="metric-label">Gerçekleşen</span>' +
            '<span class="metric-value">' + urunKategorisi.toplamGOpt.toLocaleString('tr-TR') + '</span>' +
          '</div>' +
          '<div class="metric-row">' +
            '<span class="metric-label">Fark</span>' +
            '<span class="metric-value">' + (urunKategorisi.fark > 0 ? '+' : '') + urunKategorisi.fark.toLocaleString('tr-TR') + '</span>' +
          '</div>' +
          '<div class="progress-bar-container">' +
            '<div class="progress-label">' +
              '<span>Tamamlanma</span>' +
              '<span>' + urunKategorisi.tamamlanmaOrani + '</span>' +
            '</div>' +
            '<div class="progress-bar">' +
              '<div class="progress-fill" style="width: ' + urunKategorisi.tamamlanmaOrani + '">' +
                urunKategorisi.tamamlanmaOrani +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="metric-card" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">' +
          '<div class="card-icon">🎨</div>' +
          '<div class="card-title">Tema</div>' +
          '<div class="metric-row">' +
            '<span class="metric-label">Plan Opt</span>' +
            '<span class="metric-value">' + tema.toplamPOpt.toLocaleString('tr-TR') + '</span>' +
          '</div>' +
          '<div class="metric-row">' +
            '<span class="metric-label">Gerçekleşen</span>' +
            '<span class="metric-value">' + tema.toplamGOpt.toLocaleString('tr-TR') + '</span>' +
          '</div>' +
          '<div class="metric-row">' +
            '<span class="metric-label">Fark</span>' +
            '<span class="metric-value">' + (tema.fark > 0 ? '+' : '') + tema.fark.toLocaleString('tr-TR') + '</span>' +
          '</div>' +
          '<div class="progress-bar-container">' +
            '<div class="progress-label">' +
              '<span>Tamamlanma</span>' +
              '<span>' + tema.tamamlanmaOrani + '</span>' +
            '</div>' +
            '<div class="progress-bar">' +
              '<div class="progress-fill" style="width: ' + tema.tamamlanmaOrani + '">' +
                tema.tamamlanmaOrani +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="last-update">Son güncelleme: ' + now + '</div>';
  };

  RangeBannerWidget.prototype.renderError = function(message) {
    var contentEl = this.container.querySelector('#widget-content');
    if (!contentEl) return;

    contentEl.innerHTML = 
      '<div class="error">' +
        '<strong>⚠️ Hata:</strong> ' + message +
      '</div>';
  };

  RangeBannerWidget.prototype.dispose = function() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  };

})();
