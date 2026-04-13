# Infor Ming.le Widget Development - Code Examples

## ⚠️ ÖNEMLİ: CSS Kullanımı Konusunda Kritik Uyarı

### Inline Widget CSS Sorunu

**Ming.le inline widget'larda (jQuery/Angular), CSS class kullanımı sorunludur!**

**Sorun:**
- Ming.le'nin kendi CSS'i widget içindeki class'ları **override eder**
- Buton, input gibi elementler **görünmez** veya **bozuk** görünür
- DevTools'da CSS conflict görülür

**Çözüm:**
```typescript
// ❌ YANLIŞ - CSS class (Override edilir!)
<button class="btn-save">Kaydet</button>
<style>.btn-save { background: blue; }</style>

// ✅ DOĞRU - Inline style (Override edilemez!)
<button style="width: 100%; padding: 10px; background: #2578a9; 
               color: white; border: none; border-radius: 4px;">
  Kaydet
</button>
```

**Bu Kural Geçerlidir:**
- ✅ **External Widget (iframe):** Normal CSS kullanabilirsiniz (aşağıdaki örneklerde olduğu gibi)
- ⚠️ **Inline Widget (jQuery/Angular):** **SADECE inline style kullanın!**

Aşağıdaki örneklerde External Widget için normal CSS gösterilmiştir. Inline widget için tüm stilleri `style` attribute içinde yazın.

---

## 📚 İçindekiler
1. [Veri Girişi Widget Örneği](#1-veri-girişi-widget-örneği)
2. [CRUD Uygulaması](#2-crud-uygulaması)
3. [Form Validasyonu](#3-form-validasyonu)
4. [Modal Dialog](#4-modal-dialog)
5. [Real-time Update](#5-real-time-update)
6. [Chart Integration](#6-chart-integration)
7. [File Upload](#7-file-upload)
8. [Multi-step Form](#8-multi-step-form)
9. [**Inline Widget Örneği (Inline Style)**](#9-inline-widget-örneği-inline-style)

---

## 1. Veri Girişi Widget Örneği

### External Widget - Simple Form

**widget.manifest:**
```json
{
  "widgetId": "tenant.mycompany.dataentry",
  "type": "external",
  "name": "Data Entry Widget",
  "version": "1.0.0",
  "url": "https://your-app.com/data-entry.html",
  "category": "application",
  "applicationLogicalId": "lid://infor.homepages",
  "localization": {
    "en-US": {
      "widgetTitle": "Data Entry",
      "widgetDescription": "Enter and submit data"
    }
  }
}
```

**data-entry.html:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Data Entry Widget</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Source Sans Pro', Arial, sans-serif;
            padding: 20px;
            background: #ffffff;
        }
        .form-container {
            max-width: 600px;
            margin: 0 auto;
        }
        .form-group {
            margin-bottom: 16px;
        }
        label {
            display: block;
            margin-bottom: 4px;
            font-weight: 600;
            color: #2c3e50;
        }
        input, select, textarea {
            width: 100%;
            padding: 8px 12px;
            border: 1px solid #d1d5db;
            border-radius: 4px;
            font-size: 14px;
        }
        input:focus, select:focus, textarea:focus {
            outline: none;
            border-color: #1D7FF0;
        }
        .btn {
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
        }
        .btn-primary {
            background: #1D7FF0;
            color: white;
        }
        .btn-primary:hover {
            background: #1565c0;
        }
        .btn-secondary {
            background: #6c757d;
            color: white;
            margin-left: 8px;
        }
        .message {
            padding: 12px;
            border-radius: 4px;
            margin-bottom: 16px;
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
        .loading {
            display: none;
            text-align: center;
            padding: 20px;
        }
    </style>
</head>
<body>
    <div class="form-container">
        <h2>Range Planning Form</h2>
        
        <div id="message"></div>
        <div id="loading" class="loading">⏳ Saving...</div>
        
        <form id="dataForm">
            <div class="form-group">
                <label for="season">Season *</label>
                <select id="season" name="season" required>
                    <option value="">Select Season</option>
                    <option value="SS26">Spring/Summer 2026</option>
                    <option value="FW26">Fall/Winter 2026</option>
                    <option value="SS27">Spring/Summer 2027</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="category">Category *</label>
                <input type="text" id="category" name="category" 
                       placeholder="e.g., Dresses" required>
            </div>
            
            <div class="form-group">
                <label for="target">Target Quantity *</label>
                <input type="number" id="target" name="target" 
                       min="1" placeholder="e.g., 100" required>
            </div>
            
            <div class="form-group">
                <label for="notes">Notes</label>
                <textarea id="notes" name="notes" rows="4" 
                          placeholder="Additional notes..."></textarea>
            </div>
            
            <div class="form-group">
                <button type="submit" class="btn btn-primary">Save</button>
                <button type="reset" class="btn btn-secondary">Reset</button>
            </div>
        </form>
    </div>

    <script>
        const API_URL = 'https://your-api.com/api/range';
        
        const form = document.getElementById('dataForm');
        const messageDiv = document.getElementById('message');
        const loadingDiv = document.getElementById('loading');
        
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = {
                season: form.season.value,
                category: form.category.value,
                target: parseInt(form.target.value),
                notes: form.notes.value,
                createdAt: new Date().toISOString()
            };
            
            await saveData(formData);
        });
        
        async function saveData(data) {
            try {
                loadingDiv.style.display = 'block';
                messageDiv.innerHTML = '';
                
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });
                
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                
                const result = await response.json();
                
                showMessage('✅ Data saved successfully!', 'success');
                form.reset();
                
            } catch (error) {
                console.error('Error:', error);
                showMessage('❌ Error saving data: ' + error.message, 'error');
            } finally {
                loadingDiv.style.display = 'none';
            }
        }
        
        function showMessage(text, type) {
            messageDiv.innerHTML = `<div class="message ${type}">${text}</div>`;
            setTimeout(() => {
                messageDiv.innerHTML = '';
            }, 5000);
        }
    </script>
</body>
</html>
```

---

## 2. CRUD Uygulaması

### Full CRUD Operations Widget

**crud-widget.html:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>CRUD Widget</title>
    <style>
        /* ... styles ... */
        .table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }
        .table th, .table td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #ddd;
        }
        .table th {
            background: #f8f9fa;
            font-weight: 600;
        }
        .action-btn {
            padding: 4px 8px;
            margin: 0 2px;
            border: none;
            border-radius: 3px;
            cursor: pointer;
            font-size: 12px;
        }
        .btn-edit { background: #ffc107; color: #000; }
        .btn-delete { background: #dc3545; color: #fff; }
    </style>
</head>
<body>
    <div class="container">
        <h2>Range Management</h2>
        
        <!-- Add/Edit Form -->
        <div id="formSection">
            <h3 id="formTitle">Add New Range</h3>
            <form id="rangeForm">
                <input type="hidden" id="editId" value="">
                <div class="form-group">
                    <label>Season</label>
                    <input type="text" id="season" required>
                </div>
                <div class="form-group">
                    <label>Category</label>
                    <input type="text" id="category" required>
                </div>
                <div class="form-group">
                    <label>Target</label>
                    <input type="number" id="target" required>
                </div>
                <button type="submit" class="btn btn-primary">Save</button>
                <button type="button" class="btn btn-secondary" onclick="cancelEdit()">Cancel</button>
            </form>
        </div>
        
        <!-- Data Table -->
        <table class="table">
            <thead>
                <tr>
                    <th>Season</th>
                    <th>Category</th>
                    <th>Target</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody id="dataTable">
                <tr><td colspan="4">Loading...</td></tr>
            </tbody>
        </table>
    </div>

    <script>
        const API_URL = 'https://your-api.com/api/ranges';
        let editingId = null;
        
        // Load data on page load
        loadData();
        
        // Form submit
        document.getElementById('rangeForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
                season: document.getElementById('season').value,
                category: document.getElementById('category').value,
                target: parseInt(document.getElementById('target').value)
            };
            
            if (editingId) {
                await updateData(editingId, data);
            } else {
                await createData(data);
            }
        });
        
        // CREATE
        async function createData(data) {
            try {
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                if (response.ok) {
                    alert('✅ Created successfully');
                    loadData();
                    document.getElementById('rangeForm').reset();
                }
            } catch (error) {
                alert('❌ Error: ' + error.message);
            }
        }
        
        // READ
        async function loadData() {
            try {
                const response = await fetch(API_URL);
                const data = await response.json();
                renderTable(data);
            } catch (error) {
                document.getElementById('dataTable').innerHTML = 
                    '<tr><td colspan="4">Error loading data</td></tr>';
            }
        }
        
        function renderTable(data) {
            const tbody = document.getElementById('dataTable');
            if (data.length === 0) {
                tbody.innerHTML = '<tr><td colspan="4">No data found</td></tr>';
                return;
            }
            
            tbody.innerHTML = data.map(item => `
                <tr>
                    <td>${item.season}</td>
                    <td>${item.category}</td>
                    <td>${item.target}</td>
                    <td>
                        <button class="action-btn btn-edit" onclick="editData('${item.id}')">
                            Edit
                        </button>
                        <button class="action-btn btn-delete" onclick="deleteData('${item.id}')">
                            Delete
                        </button>
                    </td>
                </tr>
            `).join('');
        }
        
        // UPDATE
        async function editData(id) {
            try {
                const response = await fetch(`${API_URL}/${id}`);
                const data = await response.json();
                
                document.getElementById('formTitle').textContent = 'Edit Range';
                document.getElementById('editId').value = id;
                document.getElementById('season').value = data.season;
                document.getElementById('category').value = data.category;
                document.getElementById('target').value = data.target;
                
                editingId = id;
            } catch (error) {
                alert('❌ Error: ' + error.message);
            }
        }
        
        async function updateData(id, data) {
            try {
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                if (response.ok) {
                    alert('✅ Updated successfully');
                    cancelEdit();
                    loadData();
                }
            } catch (error) {
                alert('❌ Error: ' + error.message);
            }
        }
        
        // DELETE
        async function deleteData(id) {
            if (!confirm('Are you sure you want to delete this item?')) return;
            
            try {
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    alert('✅ Deleted successfully');
                    loadData();
                }
            } catch (error) {
                alert('❌ Error: ' + error.message);
            }
        }
        
        function cancelEdit() {
            document.getElementById('formTitle').textContent = 'Add New Range';
            document.getElementById('rangeForm').reset();
            editingId = null;
        }
    </script>
</body>
</html>
```

---

## 3. Form Validasyonu

**validation-widget.html:**
```javascript
class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.errors = {};
    }
    
    addRule(fieldId, rules) {
        const field = document.getElementById(fieldId);
        
        field.addEventListener('blur', () => {
            this.validateField(fieldId, field.value, rules);
        });
        
        field.addEventListener('input', () => {
            if (this.errors[fieldId]) {
                this.validateField(fieldId, field.value, rules);
            }
        });
    }
    
    validateField(fieldId, value, rules) {
        const errors = [];
        
        if (rules.required && !value.trim()) {
            errors.push('This field is required');
        }
        
        if (rules.minLength && value.length < rules.minLength) {
            errors.push(`Minimum ${rules.minLength} characters required`);
        }
        
        if (rules.maxLength && value.length > rules.maxLength) {
            errors.push(`Maximum ${rules.maxLength} characters allowed`);
        }
        
        if (rules.pattern && !rules.pattern.test(value)) {
            errors.push(rules.patternMessage || 'Invalid format');
        }
        
        if (rules.min && parseFloat(value) < rules.min) {
            errors.push(`Minimum value is ${rules.min}`);
        }
        
        if (rules.max && parseFloat(value) > rules.max) {
            errors.push(`Maximum value is ${rules.max}`);
        }
        
        if (rules.custom) {
            const customError = rules.custom(value);
            if (customError) errors.push(customError);
        }
        
        this.showError(fieldId, errors);
        this.errors[fieldId] = errors.length > 0 ? errors : null;
        
        return errors.length === 0;
    }
    
    showError(fieldId, errors) {
        const field = document.getElementById(fieldId);
        let errorDiv = field.nextElementSibling;
        
        if (!errorDiv || !errorDiv.classList.contains('error-message')) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            field.parentNode.insertBefore(errorDiv, field.nextSibling);
        }
        
        if (errors.length > 0) {
            errorDiv.textContent = errors[0];
            errorDiv.style.display = 'block';
            field.classList.add('error');
        } else {
            errorDiv.style.display = 'none';
            field.classList.remove('error');
        }
    }
    
    validateAll() {
        // Validate all fields
        const allValid = Object.keys(this.errors).every(
            key => !this.errors[key]
        );
        return allValid;
    }
}

// Usage:
const validator = new FormValidator('myForm');

validator.addRule('email', {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    patternMessage: 'Invalid email address'
});

validator.addRule('quantity', {
    required: true,
    min: 1,
    max: 1000
});

validator.addRule('category', {
    required: true,
    minLength: 3,
    maxLength: 50
});

document.getElementById('myForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (validator.validateAll()) {
        // Submit form
    }
});
```

---

## 4. Modal Dialog

**modal-widget.html:**
```html
<!DOCTYPE html>
<html>
<head>
    <style>
        .modal {
            display: none;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
        }
        .modal.show {
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .modal-content {
            background: white;
            padding: 24px;
            border-radius: 8px;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
        }
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 16px;
        }
        .modal-close {
            cursor: pointer;
            font-size: 24px;
            color: #666;
        }
        .modal-footer {
            margin-top: 16px;
            text-align: right;
        }
    </style>
</head>
<body>
    <button onclick="showModal('detailModal')">Show Details</button>
    
    <!-- Modal -->
    <div id="detailModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h3>Item Details</h3>
                <span class="modal-close" onclick="hideModal('detailModal')">&times;</span>
            </div>
            <div class="modal-body">
                <div id="modalContent">
                    <!-- Dynamic content here -->
                </div>
            </div>
            <div class="modal-footer">
                <button onclick="hideModal('detailModal')">Close</button>
            </div>
        </div>
    </div>

    <script>
        function showModal(modalId) {
            document.getElementById(modalId).classList.add('show');
            document.body.style.overflow = 'hidden';
        }
        
        function hideModal(modalId) {
            document.getElementById(modalId).classList.remove('show');
            document.body.style.overflow = 'auto';
        }
        
        // Close on background click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    hideModal(modal.id);
                }
            });
        });
        
        // Escape key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal.show').forEach(modal => {
                    hideModal(modal.id);
                });
            }
        });
        
        // Load and show data in modal
        async function showItemDetails(itemId) {
            showModal('detailModal');
            
            try {
                const response = await fetch(`/api/items/${itemId}`);
                const data = await response.json();
                
                document.getElementById('modalContent').innerHTML = `
                    <p><strong>ID:</strong> ${data.id}</p>
                    <p><strong>Name:</strong> ${data.name}</p>
                    <p><strong>Status:</strong> ${data.status}</p>
                `;
            } catch (error) {
                document.getElementById('modalContent').innerHTML = 
                    '<p class="error">Error loading details</p>';
            }
        }
    </script>
</body>
</html>
```

---

## 5. Real-time Update

**realtime-widget.html:**
```javascript
class RealtimeWidget {
    constructor(apiUrl, refreshInterval = 30000) {
        this.apiUrl = apiUrl;
        this.refreshInterval = refreshInterval;
        this.intervalId = null;
        this.lastData = null;
    }
    
    start() {
        this.loadData();
        this.intervalId = setInterval(() => this.loadData(), this.refreshInterval);
    }
    
    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
    
    async loadData() {
        try {
            const response = await fetch(this.apiUrl);
            const newData = await response.json();
            
            if (this.hasChanged(newData)) {
                this.onDataUpdate(newData);
                this.lastData = newData;
            }
        } catch (error) {
            this.onError(error);
        }
    }
    
    hasChanged(newData) {
        if (!this.lastData) return true;
        return JSON.stringify(newData) !== JSON.stringify(this.lastData);
    }
    
    onDataUpdate(data) {
        // Override this method
        console.log('Data updated:', data);
        this.render(data);
    }
    
    onError(error) {
        // Override this method
        console.error('Error:', error);
    }
    
    render(data) {
        // Override this method
        document.getElementById('content').innerHTML = 
            JSON.stringify(data, null, 2);
    }
}

// Usage:
const widget = new RealtimeWidget('https://api.example.com/data', 30000);

widget.onDataUpdate = (data) => {
    document.getElementById('content').innerHTML = `
        <div class="data-card">
            <h3>${data.title}</h3>
            <p>${data.value}</p>
            <small>Last update: ${new Date().toLocaleTimeString()}</small>
        </div>
    `;
};

widget.start();

// Stop on page unload
window.addEventListener('beforeunload', () => widget.stop());
```

---

## 6. Chart Integration

**chart-widget.html:**
```html
<!DOCTYPE html>
<html>
<head>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>
    <div style="width: 100%; max-width: 600px; margin: 0 auto;">
        <canvas id="myChart"></canvas>
    </div>

    <script>
        async function loadChartData() {
            try {
                const response = await fetch('https://api.example.com/chart-data');
                const data = await response.json();
                renderChart(data);
            } catch (error) {
                console.error('Error:', error);
            }
        }
        
        function renderChart(data) {
            const ctx = document.getElementById('myChart').getContext('2d');
            
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: data.labels,
                    datasets: [{
                        label: 'Range Progress',
                        data: data.values,
                        backgroundColor: [
                            'rgba(29, 127, 240, 0.7)',
                            'rgba(74, 144, 226, 0.7)',
                            'rgba(40, 167, 69, 0.7)'
                        ],
                        borderColor: [
                            'rgba(29, 127, 240, 1)',
                            'rgba(74, 144, 226, 1)',
                            'rgba(40, 167, 69, 1)'
                        ],
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return value + '%';
                                }
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    return context.parsed.y + '% Complete';
                                }
                            }
                        }
                    }
                }
            });
        }
        
        loadChartData();
    </script>
</body>
</html>
```

---

## 7. File Upload

**upload-widget.html:**
```html
<!DOCTYPE html>
<html>
<head>
    <style>
        .upload-area {
            border: 2px dashed #ccc;
            border-radius: 8px;
            padding: 40px;
            text-align: center;
            cursor: pointer;
            transition: all 0.3s;
        }
        .upload-area:hover {
            border-color: #1D7FF0;
            background: #f8f9fa;
        }
        .upload-area.dragover {
            border-color: #1D7FF0;
            background: #e3f2fd;
        }
        .file-list {
            margin-top: 20px;
        }
        .file-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 8px 12px;
            background: #f8f9fa;
            border-radius: 4px;
            margin-bottom: 8px;
        }
        .progress-bar {
            height: 4px;
            background: #e0e0e0;
            border-radius: 2px;
            overflow: hidden;
            margin-top: 4px;
        }
        .progress-fill {
            height: 100%;
            background: #1D7FF0;
            transition: width 0.3s;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>File Upload</h2>
        
        <div class="upload-area" id="uploadArea">
            <p>📁 Drag & drop files here or click to select</p>
            <input type="file" id="fileInput" multiple style="display: none;">
        </div>
        
        <div class="file-list" id="fileList"></div>
    </div>

    <script>
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');
        const fileList = document.getElementById('fileList');
        
        uploadArea.addEventListener('click', () => fileInput.click());
        
        fileInput.addEventListener('change', (e) => {
            handleFiles(e.target.files);
        });
        
        // Drag & Drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            handleFiles(e.dataTransfer.files);
        });
        
        function handleFiles(files) {
            Array.from(files).forEach(file => {
                uploadFile(file);
            });
        }
        
        async function uploadFile(file) {
            const fileId = Date.now() + '_' + file.name;
            const fileItem = createFileItem(fileId, file.name, file.size);
            fileList.appendChild(fileItem);
            
            try {
                const formData = new FormData();
                formData.append('file', file);
                
                const xhr = new XMLHttpRequest();
                
                xhr.upload.addEventListener('progress', (e) => {
                    if (e.lengthComputable) {
                        const percent = (e.loaded / e.total) * 100;
                        updateProgress(fileId, percent);
                    }
                });
                
                xhr.addEventListener('load', () => {
                    if (xhr.status === 200) {
                        markAsComplete(fileId);
                    } else {
                        markAsError(fileId, 'Upload failed');
                    }
                });
                
                xhr.addEventListener('error', () => {
                    markAsError(fileId, 'Network error');
                });
                
                xhr.open('POST', 'https://your-api.com/api/upload');
                xhr.send(formData);
                
            } catch (error) {
                markAsError(fileId, error.message);
            }
        }
        
        function createFileItem(id, name, size) {
            const div = document.createElement('div');
            div.id = id;
            div.className = 'file-item';
            div.innerHTML = `
                <div>
                    <div class="file-name">${name}</div>
                    <div class="file-size">${formatSize(size)}</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 0%"></div>
                    </div>
                </div>
                <span class="file-status">⏳</span>
            `;
            return div;
        }
        
        function updateProgress(fileId, percent) {
            const item = document.getElementById(fileId);
            const progressFill = item.querySelector('.progress-fill');
            progressFill.style.width = percent + '%';
        }
        
        function markAsComplete(fileId) {
            const item = document.getElementById(fileId);
            item.querySelector('.file-status').textContent = '✅';
            item.querySelector('.progress-fill').style.background = '#28a745';
        }
        
        function markAsError(fileId, message) {
            const item = document.getElementById(fileId);
            item.querySelector('.file-status').textContent = '❌';
            item.querySelector('.progress-fill').style.background = '#dc3545';
        }
        
        function formatSize(bytes) {
            if (bytes < 1024) return bytes + ' B';
            if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
            return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
        }
    </script>
</body>
</html>
```

---

## 8. Multi-step Form

**multistep-form.html:**
```html
<!DOCTYPE html>
<html>
<head>
    <style>
        .steps {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
        }
        .step {
            flex: 1;
            text-align: center;
            padding: 10px;
            border-bottom: 3px solid #e0e0e0;
            color: #999;
        }
        .step.active {
            border-bottom-color: #1D7FF0;
            color: #1D7FF0;
            font-weight: 600;
        }
        .step.completed {
            border-bottom-color: #28a745;
            color: #28a745;
        }
        .step-content {
            display: none;
        }
        .step-content.active {
            display: block;
        }
        .step-buttons {
            display: flex;
            justify-content: space-between;
            margin-top: 30px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>Range Planning - Multi-step Form</h2>
        
        <!-- Steps indicator -->
        <div class="steps">
            <div class="step active" data-step="1">
                <span>1. Basic Info</span>
            </div>
            <div class="step" data-step="2">
                <span>2. Details</span>
            </div>
            <div class="step" data-step="3">
                <span>3. Review</span>
            </div>
        </div>
        
        <!-- Step 1 -->
        <div class="step-content active" data-step="1">
            <h3>Step 1: Basic Information</h3>
            <div class="form-group">
                <label>Season</label>
                <select id="season">
                    <option>SS26</option>
                    <option>FW26</option>
                </select>
            </div>
            <div class="form-group">
                <label>Category</label>
                <input type="text" id="category">
            </div>
        </div>
        
        <!-- Step 2 -->
        <div class="step-content" data-step="2">
            <h3>Step 2: Details</h3>
            <div class="form-group">
                <label>Target Quantity</label>
                <input type="number" id="target">
            </div>
            <div class="form-group">
                <label>Notes</label>
                <textarea id="notes"></textarea>
            </div>
        </div>
        
        <!-- Step 3 -->
        <div class="step-content" data-step="3">
            <h3>Step 3: Review & Submit</h3>
            <div id="review"></div>
        </div>
        
        <!-- Navigation buttons -->
        <div class="step-buttons">
            <button id="prevBtn" class="btn btn-secondary" style="display:none;">Previous</button>
            <button id="nextBtn" class="btn btn-primary">Next</button>
            <button id="submitBtn" class="btn btn-primary" style="display:none;">Submit</button>
        </div>
    </div>

    <script>
        let currentStep = 1;
        const totalSteps = 3;
        const formData = {};
        
        function showStep(step) {
            // Hide all steps
            document.querySelectorAll('.step-content').forEach(el => {
                el.classList.remove('active');
            });
            
            // Show current step
            document.querySelector(`.step-content[data-step="${step}"]`).classList.add('active');
            
            // Update step indicators
            document.querySelectorAll('.step').forEach((el, index) => {
                el.classList.remove('active', 'completed');
                if (index + 1 < step) {
                    el.classList.add('completed');
                } else if (index + 1 === step) {
                    el.classList.add('active');
                }
            });
            
            // Update buttons
            document.getElementById('prevBtn').style.display = step > 1 ? 'block' : 'none';
            document.getElementById('nextBtn').style.display = step < totalSteps ? 'block' : 'none';
            document.getElementById('submitBtn').style.display = step === totalSteps ? 'block' : 'none';
            
            // Show review on last step
            if (step === totalSteps) {
                showReview();
            }
        }
        
        function collectStepData(step) {
            if (step === 1) {
                formData.season = document.getElementById('season').value;
                formData.category = document.getElementById('category').value;
            } else if (step === 2) {
                formData.target = document.getElementById('target').value;
                formData.notes = document.getElementById('notes').value;
            }
        }
        
        function showReview() {
            document.getElementById('review').innerHTML = `
                <div class="review-item">
                    <strong>Season:</strong> ${formData.season}
                </div>
                <div class="review-item">
                    <strong>Category:</strong> ${formData.category}
                </div>
                <div class="review-item">
                    <strong>Target:</strong> ${formData.target}
                </div>
                <div class="review-item">
                    <strong>Notes:</strong> ${formData.notes || 'N/A'}
                </div>
            `;
        }
        
        document.getElementById('nextBtn').addEventListener('click', () => {
            collectStepData(currentStep);
            if (currentStep < totalSteps) {
                currentStep++;
                showStep(currentStep);
            }
        });
        
        document.getElementById('prevBtn').addEventListener('click', () => {
            if (currentStep > 1) {
                currentStep--;
                showStep(currentStep);
            }
        });
        
        document.getElementById('submitBtn').addEventListener('click', async () => {
            try {
                const response = await fetch('https://api.example.com/api/ranges', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                
                if (response.ok) {
                    alert('✅ Submitted successfully!');
                    // Reset form
                    currentStep = 1;
                    showStep(1);
                }
            } catch (error) {
                alert('❌ Error: ' + error.message);
            }
        });
    </script>
</body>
</html>
```

---

## 9. Inline Widget Örneği (Inline Style)

### ⚠️ Bu Bölüm Çok Önemli!

**Inline widget'larda (jQuery/Angular) CSS class değil, INLINE STYLE kullanılmalı!**

Aşağıdaki örnek, context-based veri okuma, ION API çağrısı ve CRUD işlemlerini **inline style** ile göstermektedir.

---

### Manifest (Inline Widget)

**widget.manifest:**
```json
{
  "widgetId": "tenant.mycompany.inline.form",
  "type": "inline",
  "framework": "jquery",
  "name": "Inline Form Widget",
  "version": "1.0.0",
  "category": "application",
  "applicationLogicalId": "lid://infor.fashionplm.fplm",
  "moduleName": "widget",
  "localization": {
    "en-US": {
      "widgetTitle": "Inline Form",
      "widgetDescription": "Data entry with inline styles"
    }
  }
}
```

---

### Widget Code (TypeScript)

**widget.ts:**
```typescript
import { IWidgetContext, IWidgetInstance, Log } from "lime";

interface StyleData {
  StyleId: number;
  StyleCode: string;
  Name: string;
  MarketField3?: { Code: string; Name: string; };
  FreeField4?: string;
}

class InlineFormWidget implements IWidgetInstance {
  private widgetContext: IWidgetContext;
  private container: JQuery;
  private currentStyleId: number | null = null;
  private styleData: StyleData | null = null;

  constructor(context: IWidgetContext) {
    this.widgetContext = context;
    this.container = this.widgetContext.getElement();
    
    this.renderEmpty();
    
    // Context'i dinle
    this.widgetContext.receive("inforBusinessContext").subscribe(
      (contextData: any) => {
        Log.debug('[InlineForm] Context received');
        this.onContextChanged(contextData);
      },
      (error: any) => {
        Log.error('[InlineForm] Context error: ' + JSON.stringify(error));
      }
    );
  }

  settingsSaved(): void {
    // Widget settings kaydedildiğinde
  }

  private onContextChanged(contextData: any) {
    if (!contextData?.entities) {
      this.renderEmpty();
      return;
    }
    
    const ctx = contextData.entities.find(
      (e: any) => e.entityType === 'CSPLMF_ContextMessage'
    );
    
    if (ctx?.moduleId) {
      this.currentStyleId = parseInt(ctx.moduleId);
      this.loadStyleData();
    } else {
      this.renderEmpty();
    }
  }

  private renderEmpty() {
    // ⚠️ KRİTİK: Tüm stiller inline!
    const html = `
      <div style="padding: 20px; text-align: center; color: #666; 
                  font-family: 'Source Sans Pro', Arial, sans-serif;">
        <div style="font-size: 48px; margin-bottom: 10px;">📋</div>
        <div style="font-size: 14px;">Lütfen bir style seçin</div>
      </div>
    `;
    this.container.html(html);
  }

  private loadStyleData() {
    this.renderLoading();
    
    const request = {
      method: "GET",
      url: `/FASHIONPLM/odata2/api/odata2/Style?$filter=StyleId eq ${this.currentStyleId}&$expand=MarketField3`,
      cache: false
    };
    
    this.widgetContext.executeIonApiAsync(request).subscribe(
      (response: any) => {
        if (response?.data?.value?.[0]) {
          this.styleData = response.data.value[0];
          this.renderForm();
        } else {
          this.renderError('Style verisi bulunamadı');
        }
      },
      (error: any) => {
        Log.error('[InlineForm] API error: ' + JSON.stringify(error));
        this.renderError('Veri yüklenirken hata oluştu');
      }
    );
  }

  private renderLoading() {
    const html = `
      <div style="padding: 30px; text-align: center; 
                  font-family: 'Source Sans Pro', Arial, sans-serif;">
        <div style="border: 4px solid rgba(0, 0, 0, 0.1); 
                    border-left-color: #1D7FF0; border-radius: 50%; 
                    width: 40px; height: 40px; animation: spin 1s linear infinite; 
                    margin: 0 auto 15px auto;"></div>
        <div style="color: #555; font-size: 14px;">Yükleniyor...</div>
      </div>
      <style>
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      </style>
    `;
    this.container.html(html);
  }

  private renderError(message: string) {
    const html = `
      <div style="padding: 20px; text-align: center; color: #dc3545; 
                  font-family: 'Source Sans Pro', Arial, sans-serif;">
        <div style="font-size: 48px; margin-bottom: 10px;">❌</div>
        <div style="font-size: 14px; font-weight: 600;">${message}</div>
      </div>
    `;
    this.container.html(html);
  }

  private renderForm() {
    if (!this.styleData) return;
    
    const psf = this.styleData.MarketField3?.Code || 'N/A';
    const currentPrice = this.styleData.FreeField4 || '-';
    
    // ⚠️ KRİTİK: Tüm CSS inline style olarak yazılmış!
    const html = `
      <div style="padding: 15px; background: white; 
                  font-family: 'Source Sans Pro', Arial, sans-serif;">
        
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center; 
                    margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid #2578a9;">
          <div>
            <div style="font-size: 16px; font-weight: 600; color: #2c3e50; margin-bottom: 4px;">
              ${this.styleData.StyleCode}
            </div>
            <div style="font-size: 13px; color: #666;">
              ${this.styleData.Name}
            </div>
          </div>
          <div style="background: #e3f2fd; padding: 6px 12px; border-radius: 4px; 
                      color: #1976d2; font-size: 13px; font-weight: 600;">
            PSF: ${psf}
          </div>
        </div>
        
        <!-- Current Price -->
        <div style="margin-bottom: 15px; font-size: 13px; color: #555;">
          <strong>Mevcut Fiyat (FreeField4):</strong> 
          <span id="current-price" style="color: #2e7d32; font-weight: 600;">${currentPrice}</span>
        </div>
        
        <!-- Input Section -->
        <div style="margin-bottom: 15px;">
          <label style="display: block; margin-bottom: 6px; font-size: 13px; 
                        font-weight: 600; color: #333;">
            Markup (%):
          </label>
          <input 
            type="number" 
            id="markup-input" 
            placeholder="Örn: 10"
            min="0"
            style="width: 100%; padding: 8px 10px; border: 1px solid #e1e4e8; 
                   border-radius: 4px; font-size: 14px; box-sizing: border-box;">
        </div>
        
        <!-- Result Section -->
        <div id="result-section" 
             style="background: #f0f8f0; border: 2px solid #c3e6cb; border-radius: 6px; 
                    padding: 12px; margin-bottom: 10px; display: none;">
          <div style="display: flex; justify-content: space-between; align-items: center; 
                      margin-bottom: 12px;">
            <span style="font-size: 14px; color: #555;">Önerilen Fiyat:</span>
            <strong id="calculated-price" 
                    style="font-size: 20px; color: #2e7d32; font-weight: 700;">-</strong>
          </div>
          
          <!-- Save Button (KRİTİK: Inline style!) -->
          <button 
            id="save-btn" 
            type="button"
            disabled
            style="width: 100%; padding: 10px; background: #2578a9; color: white; 
                   border: none; border-radius: 4px; font-size: 14px; 
                   font-weight: 600; cursor: pointer; transition: all 0.2s;">
            Kaydet (FreeField4)
          </button>
        </div>
        
        <!-- Message Area -->
        <div id="message-area"></div>
      </div>
    `;
    
    this.container.html(html);
    this.attachEventHandlers();
  }

  private attachEventHandlers() {
    const $markupInput = this.container.find('#markup-input');
    const $calculatedPrice = this.container.find('#calculated-price');
    const $saveBtn = this.container.find('#save-btn');
    const $resultSection = this.container.find('#result-section');
    const $messageArea = this.container.find('#message-area');
    
    // Markup input değiştiğinde otomatik hesapla
    $markupInput.on('input', () => {
      const markup = parseFloat($markupInput.val() as string);
      $messageArea.empty();
      
      if (isNaN(markup) || markup < 0) {
        $calculatedPrice.text('-');
        $saveBtn.prop('disabled', true);
        $resultSection.hide();
        if ($markupInput.val() !== '') {
          $messageArea.html(
            '<div style="padding: 8px; background: #f8d7da; color: #721c24; ' +
            'border: 1px solid #f5c6cb; border-radius: 4px; font-size: 13px;">' +
            '⚠️ Geçerli bir markup değeri girin (0 veya üzeri)</div>'
          );
        }
        return;
      }
      
      const psfValue = parseFloat(this.styleData!.MarketField3?.Code || '0');
      
      if (isNaN(psfValue) || psfValue === 0) {
        $messageArea.html(
          '<div style="padding: 8px; background: #f8d7da; color: #721c24; ' +
          'border: 1px solid #f5c6cb; border-radius: 4px; font-size: 13px;">' +
          '⚠️ PSF bilgisi bulunamadı veya geçersiz.</div>'
        );
        $saveBtn.prop('disabled', true);
        $resultSection.hide();
        return;
      }
      
      const calculatedPrice = psfValue * (1 + markup / 100);
      $calculatedPrice.text(calculatedPrice.toFixed(2));
      $saveBtn.prop('disabled', false);
      $resultSection.show();
    });
    
    // Save button click
    $saveBtn.on('click', () => this.savePrice($saveBtn, $messageArea));
  }

  private savePrice($saveBtn: JQuery, $messageArea: JQuery) {
    const calculatedPrice = this.container.find('#calculated-price').text();
    
    if (!calculatedPrice || calculatedPrice === '-') {
      $messageArea.html(
        '<div style="padding: 8px; background: #f8d7da; color: #721c24; ' +
        'border: 1px solid #f5c6cb; border-radius: 4px; font-size: 13px;">' +
        '⚠️ Hesaplanan fiyat yok. Lütfen önce markup girin.</div>'
      );
      return;
    }
    
    $saveBtn.prop('disabled', true).text('Kaydediliyor...');
    $messageArea.empty();
    
    const request = {
      method: "PATCH",
      url: `/FASHIONPLM/odata2/api/odata2/STYLE(${this.currentStyleId})`,
      cache: false,
      headers: {
        "Content-Type": "application/json"
      },
      data: {
        FreeField4: calculatedPrice
      }
    };
    
    this.widgetContext.executeIonApiAsync(request).subscribe(
      (response: any) => {
        Log.debug('[InlineForm] Price saved successfully');
        
        $saveBtn.prop('disabled', false).text('Kaydet (FreeField4)');
        $messageArea.html(
          '<div style="padding: 8px; background: #d4edda; color: #155724; ' +
          'border: 1px solid #c3e6cb; border-radius: 4px; font-size: 13px;">' +
          '✅ Fiyat başarıyla kaydedildi!</div>'
        );
        
        // Refresh data after 1 second
        setTimeout(() => {
          if (this.currentStyleId) {
            this.loadStyleData();
          }
        }, 1000);
      },
      (error: any) => {
        Log.error('[InlineForm] Save error: ' + JSON.stringify(error));
        
        $saveBtn.prop('disabled', false).text('Kaydet (FreeField4)');
        $messageArea.html(
          '<div style="padding: 8px; background: #f8d7da; color: #721c24; ' +
          'border: 1px solid #f5c6cb; border-radius: 4px; font-size: 13px;">' +
          '❌ Kaydetme hatası: ' + (error.message || 'Bilinmeyen hata') + '</div>'
        );
      }
    );
  }
}

export const widgetFactory = (context: IWidgetContext): IWidgetInstance => {
  return new InlineFormWidget(context);
};
```

---

### Önemli Noktalar

1. **Inline Style Kullanımı:**
   - Tüm CSS `style` attribute içinde
   - Class kullanılmamış
   - Ming.le CSS override edemez

2. **Context API:**
   - `receive("inforBusinessContext")` ile context dinlenir
   - `moduleId` extract edilir
   - Dinamik veri yüklenir

3. **ION API:**
   - GET request ile veri çekilir
   - PATCH request ile veri güncellenir
   - `executeIonApiAsync()` kullanılır

4. **Error Handling:**
   - Her API çağrısında error handler
   - User-friendly mesajlar
   - `Log.error()` ile loglama

5. **Dynamic Updates:**
   - Input değiştiğinde otomatik hesaplama
   - Save sonrası refresh
   - Real-time feedback

---

## 🎓 Sonuç

Bu örnekler ile:
- ✅ Veri girişi yapabilirsiniz
- ✅ CRUD operasyonları gerçekleştirebilirsiniz
- ✅ Form validasyonu ekleyebilirsiniz
- ✅ Modal dialog kullanabilirsiniz
- ✅ Real-time güncelleme yapabilirsiniz
- ✅ Chart/grafik gösterebilirsiniz
- ✅ Dosya upload edebilirsiniz
- ✅ Multi-step form oluşturabilirsiniz
- ✅ **Inline widget'larda inline style kullanabilirsiniz** (KRİTİK!)

**Ming.le widget'ları tam teşekküllü uygulamalara dönüştürülebilir!**

### ⚠️ Son Hatırlatma: CSS Kullanımı

| Widget Tipi | CSS Yöntemi | Örnek |
|-------------|-------------|-------|
| **Inline (jQuery/Angular)** | **Inline style ZORUNLU** | `<button style="...">` |
| **External (iframe)** | Normal CSS | `<style>button {...}</style>` |

**Inline widget'larda CSS class kullanmayın! Ming.le override eder!**

---

**Son Güncelleme:** 2026-02-18  
**Doküman Versiyonu:** 1.0  
**Yazar:** AI Assistant (Cursor IDE)
