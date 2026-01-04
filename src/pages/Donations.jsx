import React, { useState } from 'react';
import { Plus, Trash2, Edit, Gift, User } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId, formatCurrency, formatDate } from '../utils/storage';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import Modal from '../components/Modal';
import './Donations.css';

const Donations = () => {
  const [donations, setDonations] = useLocalStorage('donations', []);
  const [showModal, setShowModal] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState(null);

  const [formData, setFormData] = useState({
    donorName: '',
    amount: '',
    type: 'money',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const totalDonations = donations.reduce((sum, don) => 
    don.type === 'money' ? sum + Number(don.amount) : sum, 0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedDonation) {
      setDonations(donations.map(don =>
        don.id === selectedDonation.id ? { ...formData, id: don.id } : don
      ));
    } else {
      const newDonation = {
        ...formData,
        id: generateId(),
        createdAt: new Date().toISOString()
      };
      setDonations([...donations, newDonation]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      donorName: '',
      amount: '',
      type: 'money',
      date: new Date().toISOString().split('T')[0],
      notes: ''
    });
    setSelectedDonation(null);
    setShowModal(false);
  };

  const handleEdit = (donation) => {
    setSelectedDonation(donation);
    setFormData(donation);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (confirm('هل أنت متأكد من حذف هذا التبرع؟')) {
      setDonations(donations.filter(don => don.id !== id));
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">التبرعات</h1>
          <p className="page-subtitle">إدارة وتتبع جميع التبرعات</p>
        </div>
        <Button icon={Plus} onClick={() => setShowModal(true)}>
          إضافة تبرع
        </Button>
      </div>

      {/* Summary */}
      <div className="donations-summary glass">
        <div className="summary-item">
          <Gift size={32} className="summary-icon" />
          <div>
            <p className="summary-label">إجمالي التبرعات النقدية</p>
            <p className="summary-value">{formatCurrency(totalDonations)}</p>
          </div>
        </div>
        <div className="summary-item">
          <User size={32} className="summary-icon" />
          <div>
            <p className="summary-label">عدد المتبرعين</p>
            <p className="summary-value">{new Set(donations.map(d => d.donorName)).size}</p>
          </div>
        </div>
      </div>

      {/* Donations List */}
      <div className="donations-grid">
        {donations.length === 0 ? (
          <div className="empty-state">
            <Gift size={64} strokeWidth={1} />
            <h3>لا توجد تبرعات</h3>
            <p>ابدأ بإضافة تبرع جديد</p>
          </div>
        ) : (
          donations
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map(donation => (
              <Card key={donation.id} className="donation-card">
                <div className="donation-header">
                  <div className="donor-info">
                    <div className="donor-avatar">
                      {donation.donorName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="donor-name">{donation.donorName}</h3>
                      <p className="donation-date">{formatDate(donation.date)}</p>
                    </div>
                  </div>
                  <div className="donation-actions">
                    <button className="action-btn edit-btn" onClick={() => handleEdit(donation)}>
                      <Edit size={18} />
                    </button>
                    <button className="action-btn delete-btn" onClick={() => handleDelete(donation.id)}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="donation-details">
                  <div className="detail-item">
                    <span className="detail-label">النوع:</span>
                    <span className={`type-badge type-${donation.type}`}>
                      {donation.type === 'money' ? 'نقدي' : 'عيني'}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">القيمة:</span>
                    <span className="donation-amount">
                      {donation.type === 'money' ? formatCurrency(donation.amount) : donation.amount}
                    </span>
                  </div>
                </div>

                {donation.notes && (
                  <p className="donation-notes">{donation.notes}</p>
                )}
              </Card>
            ))
        )}
      </div>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={resetForm}
        title={selectedDonation ? 'تعديل التبرع' : 'إضافة تبرع جديد'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="donation-form">
          <Input
            label="اسم المتبرع"
            name="donorName"
            value={formData.donorName}
            onChange={handleChange}
            placeholder="أدخل اسم المتبرع"
            required
          />

          <div className="input-group">
            <label className="input-label">نوع التبرع *</label>
            <select
              className="input"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="money">نقدي</option>
              <option value="inkind">عيني</option>
            </select>
          </div>

          <Input
            label={formData.type === 'money' ? 'المبلغ' : 'الوصف'}
            name="amount"
            type={formData.type === 'money' ? 'number' : 'text'}
            value={formData.amount}
            onChange={handleChange}
            placeholder={formData.type === 'money' ? '0.00' : 'وصف التبرع العيني'}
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
            <Button type="button" variant="secondary" onClick={resetForm}>
              إلغاء
            </Button>
            <Button type="submit" variant="primary">
              {selectedDonation ? 'تحديث' : 'حفظ'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Donations;
