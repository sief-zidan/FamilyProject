import React, { useState } from 'react';
import { Plus, Trash2, Edit, DollarSign, Calendar, Filter } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId, formatCurrency, formatDate } from '../utils/storage';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import Modal from '../components/Modal';
import './Expenses.css';

const Expenses = () => {
  const [expenses, setExpenses] = useLocalStorage('expenses', []);
  const [showModal, setShowModal] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'operational',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  const categories = [
    { value: 'operational', label: 'تشغيلية' },
    { value: 'rent', label: 'إيجار' },
    { value: 'utilities', label: 'خدمات' },
    { value: 'salaries', label: 'رواتب' },
    { value: 'supplies', label: 'مستلزمات' },
    { value: 'maintenance', label: 'صيانة' },
    { value: 'other', label: 'أخرى' }
  ];

  const filteredExpenses = filterCategory === 'all'
    ? expenses
    : expenses.filter(exp => exp.category === filterCategory);

  const totalExpenses = filteredExpenses.reduce((sum, exp) => sum + Number(exp.amount), 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedExpense) {
      setExpenses(expenses.map(exp =>
        exp.id === selectedExpense.id ? { ...formData, id: exp.id } : exp
      ));
    } else {
      const newExpense = {
        ...formData,
        id: generateId(),
        createdAt: new Date().toISOString()
      };
      setExpenses([...expenses, newExpense]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      amount: '',
      category: 'operational',
      date: new Date().toISOString().split('T')[0],
      description: ''
    });
    setSelectedExpense(null);
    setShowModal(false);
  };

  const handleEdit = (expense) => {
    setSelectedExpense(expense);
    setFormData(expense);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (confirm('هل أنت متأكد من حذف هذا المصروف؟')) {
      setExpenses(expenses.filter(exp => exp.id !== id));
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">المصروفات</h1>
          <p className="page-subtitle">إدارة وتتبع جميع المصروفات</p>
        </div>
        <Button icon={Plus} onClick={() => setShowModal(true)}>
          إضافة مصروف
        </Button>
      </div>

      {/* Summary Card */}
      <div className="summary-card glass">
        <div className="summary-item">
          <DollarSign size={32} className="summary-icon" />
          <div>
            <p className="summary-label">إجمالي المصروفات</p>
            <p className="summary-value">{formatCurrency(totalExpenses)}</p>
          </div>
        </div>
        <div className="summary-item">
          <Calendar size={32} className="summary-icon" />
          <div>
            <p className="summary-label">عدد المصروفات</p>
            <p className="summary-value">{filteredExpenses.length}</p>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="filter-section">
        <div className="input-group">
          <label className="input-label">
            <Filter size={18} />
            <span>تصفية حسب الفئة</span>
          </label>
          <select
            className="input"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="all">جميع الفئات</option>
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Expenses List */}
      <div className="expenses-list">
        {filteredExpenses.length === 0 ? (
          <div className="empty-state">
            <DollarSign size={64} strokeWidth={1} />
            <h3>لا توجد مصروفات</h3>
            <p>ابدأ بإضافة مصروف جديد</p>
          </div>
        ) : (
          filteredExpenses
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map(expense => (
              <Card key={expense.id} className="expense-card" hover={false}>
                <div className="expense-header">
                  <div>
                    <h3 className="expense-title">{expense.title}</h3>
                    <p className="expense-meta">
                      <span className="category-badge">
                        {categories.find(c => c.value === expense.category)?.label}
                      </span>
                      <span className="expense-date">{formatDate(expense.date)}</span>
                    </p>
                  </div>
                  <div className="expense-actions">
                    <button className="action-btn edit-btn" onClick={() => handleEdit(expense)}>
                      <Edit size={18} />
                    </button>
                    <button className="action-btn delete-btn" onClick={() => handleDelete(expense.id)}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                {expense.description && (
                  <p className="expense-description">{expense.description}</p>
                )}
                <div className="expense-amount">{formatCurrency(expense.amount)}</div>
              </Card>
            ))
        )}
      </div>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={resetForm}
        title={selectedExpense ? 'تعديل المصروف' : 'إضافة مصروف جديد'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="expense-form">
          <Input
            label="عنوان المصروف"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="مثال: فاتورة كهرباء"
            required
          />

          <Input
            label="المبلغ"
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="0.00"
            required
          />

          <div className="input-group">
            <label className="input-label">الفئة *</label>
            <select
              className="input"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>

          <Input
            label="التاريخ"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <div className="input-group">
            <label className="input-label">الوصف</label>
            <textarea
              className="input"
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              placeholder="تفاصيل إضافية..."
            />
          </div>

          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={resetForm}>
              إلغاء
            </Button>
            <Button type="submit" variant="primary">
              {selectedExpense ? 'تحديث' : 'حفظ'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Expenses;
