import React, { useState } from 'react';
import Input from './Input';
import Button from './Button';
import './DisbursementModal.css';

const DisbursementModal = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    type: 'food',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="disbursement-form">
      <div className="input-group">
        <label className="input-label">نوع الصرف *</label>
        <select
          className="input"
          name="type"
          value={formData.type}
          onChange={handleChange}
          required
        >
          <option value="food">طعام</option>
          <option value="money">أموال</option>
          <option value="clothes">ملابس</option>
          <option value="medicine">أدوية</option>
          <option value="other">أخرى</option>
        </select>
      </div>

      <Input
        label="القيمة / الكمية"
        name="amount"
        value={formData.amount}
        onChange={handleChange}
        placeholder={formData.type === 'money' ? 'المبلغ بالجنيه' : 'وصف الكمية'}
        required
      />

      <Input
        label="التاريخ"
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        required
      />

      <div className="input-group">
        <label className="input-label">ملاحظات</label>
        <textarea
          className="input"
          name="notes"
          rows="3"
          value={formData.notes}
          onChange={handleChange}
          placeholder="أي ملاحظات إضافية..."
        />
      </div>

      <div className="form-actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          إلغاء
        </Button>
        <Button type="submit" variant="success">
          حفظ الصرف
        </Button>
      </div>
    </form>
  );
};

export default DisbursementModal;
