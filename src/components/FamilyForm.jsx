import React, { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import Input from './Input';
import Button from './Button';
import './FamilyForm.css';

const FamilyForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    // Husband data
    husbandName: '',
    husbandNationalId: '',
    husbandAge: '',
    husbandMedicalCondition: '',
    // Wife data
    wifeName: '',
    wifeNationalId: '',
    wifeAge: '',
    wifeMedicalCondition: '',
    // Family data
    phone: '',
    address: '',
    notes: '',
    children: []
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleChildChange = (index, field, value) => {
    const newChildren = [...formData.children];
    newChildren[index] = { ...newChildren[index], [field]: value };
    setFormData(prev => ({ ...prev, children: newChildren }));
  };

  const addChild = () => {
    setFormData(prev => ({
      ...prev,
      children: [...prev.children, { name: '', age: '', gender: 'male', medicalCondition: '' }]
    }));
  };

  const removeChild = (index) => {
    setFormData(prev => ({
      ...prev,
      children: prev.children.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="family-form">
      <div className="form-section">
        <h3 className="section-title">بيانات الزوج</h3>
        <div className="form-grid">
          <Input
            label="اسم الزوج"
            name="husbandName"
            value={formData.husbandName}
            onChange={handleChange}
            placeholder="أدخل اسم الزوج"
            required
          />
          <Input
            label="الرقم القومي"
            name="husbandNationalId"
            value={formData.husbandNationalId}
            onChange={handleChange}
            placeholder="الرقم القومي للزوج"
          />
          <Input
            label="السن"
            name="husbandAge"
            type="number"
            value={formData.husbandAge}
            onChange={handleChange}
            placeholder="السن"
          />
          <Input
            label="الحالة المرضية"
            name="husbandMedicalCondition"
            value={formData.husbandMedicalCondition}
            onChange={handleChange}
            placeholder="إن وجدت"
          />
        </div>
      </div>

      <div className="form-section">
        <h3 className="section-title">بيانات الزوجة</h3>
        <div className="form-grid">
          <Input
            label="اسم الزوجة"
            name="wifeName"
            value={formData.wifeName}
            onChange={handleChange}
            placeholder="أدخل اسم الزوجة"
            required
          />
          <Input
            label="الرقم القومي"
            name="wifeNationalId"
            value={formData.wifeNationalId}
            onChange={handleChange}
            placeholder="الرقم القومي للزوجة"
          />
          <Input
            label="السن"
            name="wifeAge"
            type="number"
            value={formData.wifeAge}
            onChange={handleChange}
            placeholder="السن"
          />
          <Input
            label="الحالة المرضية"
            name="wifeMedicalCondition"
            value={formData.wifeMedicalCondition}
            onChange={handleChange}
            placeholder="إن وجدت"
          />
        </div>
      </div>

      <div className="form-section">
        <h3 className="section-title">بيانات الاتصال والعنوان</h3>
        <div className="form-grid">
          <Input
            label="رقم الهاتف"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="01xxxxxxxxx"
          />
          <Input
            label="العنوان"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="أدخل العنوان الكامل"
          />
        </div>
      </div>

      <div className="form-section">
        <div className="section-header">
          <h3 className="section-title">الأولاد ({formData.children.length})</h3>
          <Button type="button" size="sm" icon={Plus} onClick={addChild}>
            إضافة ولد
          </Button>
        </div>

        {formData.children.map((child, index) => (
          <div key={index} className="child-card glass">
            <div className="child-header">
              <span className="child-number">ولد {index + 1}</span>
              <button
                type="button"
                className="remove-child-btn"
                onClick={() => removeChild(index)}
              >
                <Trash2 size={16} />
              </button>
            </div>
            <div className="form-grid">
              <Input
                label="الاسم"
                value={child.name}
                onChange={(e) => handleChildChange(index, 'name', e.target.value)}
                placeholder="اسم الولد"
              />
              <Input
                label="العمر"
                type="number"
                value={child.age}
                onChange={(e) => handleChildChange(index, 'age', e.target.value)}
                placeholder="العمر"
              />
              <div className="input-group">
                <label className="input-label">الجنس</label>
                <select
                  className="input"
                  value={child.gender}
                  onChange={(e) => handleChildChange(index, 'gender', e.target.value)}
                >
                  <option value="male">ذكر</option>
                  <option value="female">أنثى</option>
                </select>
              </div>
              <Input
                label="الحالة المرضية"
                value={child.medicalCondition}
                onChange={(e) => handleChildChange(index, 'medicalCondition', e.target.value)}
                placeholder="إن وجدت"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="form-section">
        <h3 className="section-title">ملاحظات</h3>
        <div className="input-group">
          <textarea
            className="input"
            name="notes"
            rows="4"
            value={formData.notes}
            onChange={handleChange}
            placeholder="أي ملاحظات إضافية..."
          />
        </div>
      </div>

      <div className="form-actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          إلغاء
        </Button>
        <Button type="submit" variant="primary">
          {initialData ? 'تحديث البيانات' : 'إضافة الأسرة'}
        </Button>
      </div>
    </form>
  );
};

export default FamilyForm;
