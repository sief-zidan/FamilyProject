import React from 'react';
import { X, User, Users, Phone, MapPin, Calendar, AlertCircle } from 'lucide-react';
import { formatDate, formatCurrency } from '../utils/storage';
import './FamilyDetailsModal.css';

const FamilyDetailsModal = ({ family, disbursements, onClose }) => {
  if (!family) return null;

  const familyDisbursements = disbursements.filter(d => d.familyId === family.id);
  const totalDisbursed = familyDisbursements
    .filter(d => d.type === 'money')
    .reduce((sum, d) => sum + Number(d.amount || 0), 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">تفاصيل الأسرة</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-body family-details-content">
          {/* Husband Details */}
          <div className="details-section glass">
            <div className="section-header">
              <User size={24} className="section-icon" />
              <h3>بيانات الزوج</h3>
            </div>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">الاسم:</span>
                <span className="detail-value">{family.husbandName}</span>
              </div>
              {family.husbandNationalId && (
                <div className="detail-item">
                  <span className="detail-label">الرقم القومي:</span>
                  <span className="detail-value">{family.husbandNationalId}</span>
                </div>
              )}
              {family.husbandAge && (
                <div className="detail-item">
                  <span className="detail-label">السن:</span>
                  <span className="detail-value">{family.husbandAge} سنة</span>
                </div>
              )}
              {family.husbandMedicalCondition && (
                <div className="detail-item medical">
                  <span className="detail-label">
                    <AlertCircle size={16} />
                    الحالة المرضية:
                  </span>
                  <span className="detail-value">{family.husbandMedicalCondition}</span>
                </div>
              )}
            </div>
          </div>

          {/* Wife Details */}
          <div className="details-section glass">
            <div className="section-header">
              <User size={24} className="section-icon" />
              <h3>بيانات الزوجة</h3>
            </div>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">الاسم:</span>
                <span className="detail-value">{family.wifeName}</span>
              </div>
              {family.wifeNationalId && (
                <div className="detail-item">
                  <span className="detail-label">الرقم القومي:</span>
                  <span className="detail-value">{family.wifeNationalId}</span>
                </div>
              )}
              {family.wifeAge && (
                <div className="detail-item">
                  <span className="detail-label">السن:</span>
                  <span className="detail-value">{family.wifeAge} سنة</span>
                </div>
              )}
              {family.wifeMedicalCondition && (
                <div className="detail-item medical">
                  <span className="detail-label">
                    <AlertCircle size={16} />
                    الحالة المرضية:
                  </span>
                  <span className="detail-value">{family.wifeMedicalCondition}</span>
                </div>
              )}
            </div>
          </div>

          {/* Contact & Address */}
          <div className="details-section glass">
            <div className="section-header">
              <Phone size={24} className="section-icon" />
              <h3>بيانات الاتصال والعنوان</h3>
            </div>
            <div className="details-grid">
              {family.phone && (
                <div className="detail-item">
                  <span className="detail-label">الهاتف:</span>
                  <span className="detail-value" dir="ltr">{family.phone}</span>
                </div>
              )}
              {family.address && (
                <div className="detail-item full-width">
                  <span className="detail-label">
                    <MapPin size={16} />
                    العنوان:
                  </span>
                  <span className="detail-value">{family.address}</span>
                </div>
              )}
            </div>
          </div>

          {/* Children */}
          {family.children && family.children.length > 0 && (
            <div className="details-section glass">
              <div className="section-header">
                <Users size={24} className="section-icon" />
                <h3>الأولاد ({family.children.length})</h3>
              </div>
              <div className="children-list">
                {family.children.map((child, index) => (
                  <div key={index} className="child-item">
                    <div className="child-number">{index + 1}</div>
                    <div className="child-details">
                      <div className="child-name">{child.name}</div>
                      <div className="child-info">
                        {child.age && <span>{child.age} سنة</span>}
                        {child.gender && <span>{child.gender === 'male' ? 'ذكر' : 'أنثى'}</span>}
                      </div>
                      {child.medicalCondition && (
                        <div className="child-medical">
                          <AlertCircle size={14} />
                          {child.medicalCondition}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Disbursements Summary */}
          <div className="details-section glass">
            <div className="section-header">
              <Calendar size={24} className="section-icon" />
              <h3>إجمالي الصرف للأسرة</h3>
            </div>
            <div className="disbursement-summary">
              <div className="total-amount">{formatCurrency(totalDisbursed)}</div>
              <div className="total-count">عدد العمليات: {familyDisbursements.length}</div>
            </div>
          </div>

          {/* Disbursements History */}
          {familyDisbursements.length > 0 && (
            <div className="details-section glass">
              <div className="section-header">
                <h3>تاريخ المصروفات</h3>
              </div>
              <div className="disbursements-list">
                {familyDisbursements
                  .sort((a, b) => new Date(b.date) - new Date(a.date))
                  .map((disbursement, index) => (
                    <div key={index} className="disbursement-item">
                      <div className="disbursement-header">
                        <span className={`type-badge type-${disbursement.type}`}>
                          {getTypeLabel(disbursement.type)}
                        </span>
                        <span className="disbursement-date">{formatDate(disbursement.date)}</span>
                      </div>
                      <div className="disbursement-amount">
                        {disbursement.type === 'money' 
                          ? formatCurrency(disbursement.amount)
                          : disbursement.amount}
                      </div>
                      {disbursement.notes && (
                        <div className="disbursement-notes">{disbursement.notes}</div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Notes */}
          {family.notes && (
            <div className="details-section glass">
              <div className="section-header">
                <h3>ملاحظات</h3>
              </div>
              <p className="family-notes">{family.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

function getTypeLabel(type) {
  const labels = {
    food: 'طعام',
    money: 'أموال',
    clothes: 'ملابس',
    medicine: 'أدوية',
    other: 'أخرى'
  };
  return labels[type] || type;
}

export default FamilyDetailsModal;
