import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, DollarSign, Users as UsersIcon, Eye, List } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId, formatCurrency } from '../utils/storage';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import Modal from '../components/Modal';
import FamilyForm from '../components/FamilyForm';
import DisbursementModal from '../components/DisbursementModal';
import FamilyDetailsModal from '../components/FamilyDetailsModal';
import './People.css';

const People = () => {
  const [families, setFamilies] = useLocalStorage('families', []);
  const [disbursements, setDisbursements] = useLocalStorage('disbursements', []);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDisbursementModal, setShowDisbursementModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedFamily, setSelectedFamily] = useState(null);

  const filteredFamilies = families.filter(family =>
    family.husbandName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    family.wifeName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddFamily = (familyData) => {
    const newFamily = {
      ...familyData,
      id: generateId(),
      createdAt: new Date().toISOString()
    };
    setFamilies([...families, newFamily]);
    setShowAddModal(false);
  };

  const handleEditFamily = (familyData) => {
    setFamilies(families.map(f => 
      f.id === selectedFamily.id ? { ...familyData, id: f.id, createdAt: f.createdAt } : f
    ));
    setShowEditModal(false);
    setSelectedFamily(null);
  };

  const handleDeleteFamily = (id) => {
    if (confirm('هل أنت متأكد من حذف هذه الأسرة؟')) {
      setFamilies(families.filter(f => f.id !== id));
    }
  };

  const handleAddDisbursement = (disbursementData) => {
    const newDisbursement = {
      ...disbursementData,
      id: generateId(),
      familyId: selectedFamily.id,
      familyName: selectedFamily.husbandName,
      createdAt: new Date().toISOString()
    };
    setDisbursements([...disbursements, newDisbursement]);
    setShowDisbursementModal(false);
    setSelectedFamily(null);
  };

  const openEditModal = (family) => {
    setSelectedFamily(family);
    setShowEditModal(true);
  };

  const openDisbursementModal = (family) => {
    setSelectedFamily(family);
    setShowDisbursementModal(true);
  };

  const openDetailsModal = (family) => {
    setSelectedFamily(family);
    setShowDetailsModal(true);
  };

  const getFamilyDisbursementTotal = (familyId) => {
    return disbursements
      .filter(d => d.familyId === familyId && d.type === 'money')
      .reduce((sum, d) => sum + Number(d.amount || 0), 0);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">قائمة الأسر</h1>
          <p className="page-subtitle">إدارة بيانات الأسر والصرف</p>
        </div>
        <Button icon={Plus} onClick={() => setShowAddModal(true)}>
          إضافة أسرة جديدة
        </Button>
      </div>

      {/* Search */}
      <div className="search-section">
        <Input
          placeholder="البحث عن أسرة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          icon={Search}
        />
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card glass">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #8b5cf6, #ec4899)' }}>
            <UsersIcon size={24} />
          </div>
          <div>
            <p className="stat-label">إجمالي الأسر</p>
            <p className="stat-value">{families.length}</p>
          </div>
        </div>
        <div className="stat-card glass">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10b981, #22d3ee)' }}>
            <DollarSign size={24} />
          </div>
          <div>
            <p className="stat-label">عمليات الصرف</p>
            <p className="stat-value">{disbursements.length}</p>
          </div>
        </div>
      </div>

      {/* Families List */}
      <div className="families-grid">
        {filteredFamilies.length === 0 ? (
          <div className="empty-state">
            <UsersIcon size={64} strokeWidth={1} />
            <h3>لا توجد أسر</h3>
            <p>ابدأ بإضافة أسرة جديدة</p>
          </div>
        ) : (
          filteredFamilies.map((family) => (
            <Card key={family.id} className="family-card">
              <div className="family-header">
                <h3 className="family-name">{family.husbandName}</h3>
                <div className="family-actions">
                  <button
                    className="action-btn edit-btn"
                    onClick={() => openEditModal(family)}
                    title="تعديل"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    className="action-btn delete-btn"
                    onClick={() => handleDeleteFamily(family.id)}
                    title="حذف"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <div className="family-info">
                <div className="info-row">
                  <span className="info-label">الزوج:</span>
                  <span>{family.husbandName}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">الزوجة:</span>
                  <span>{family.wifeName}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">عدد الأولاد:</span>
                  <span>{family.children?.length || 0}</span>
                </div>
                {family.phone && (
                  <div className="info-row">
                    <span className="info-label">الهاتف:</span>
                    <span dir="ltr">{family.phone}</span>
                  </div>
                )}
                <div className="info-row highlight">
                  <span className="info-label">إجمالي الصرف:</span>
                  <span className="total-disbursement">
                    {formatCurrency(getFamilyDisbursementTotal(family.id))}
                  </span>
                </div>
              </div>

              <div className="card-actions">
                <Button
                  variant="outline"
                  size="sm"
                  icon={Eye}
                  onClick={() => openDetailsModal(family)}
                >
                  عرض التفاصيل
                </Button>
                <Button
                  variant="success"
                  size="sm"
                  icon={DollarSign}
                  onClick={() => openDisbursementModal(family)}
                >
                  إضافة صرف
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Modals */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="إضافة أسرة جديدة"
        size="lg"
      >
        <FamilyForm onSubmit={handleAddFamily} onCancel={() => setShowAddModal(false)} />
      </Modal>

      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedFamily(null);
        }}
        title="تعديل بيانات الأسرة"
        size="lg"
      >
        <FamilyForm
          initialData={selectedFamily}
          onSubmit={handleEditFamily}
          onCancel={() => {
            setShowEditModal(false);
            setSelectedFamily(null);
          }}
        />
      </Modal>

      <Modal
        isOpen={showDisbursementModal}
        onClose={() => {
          setShowDisbursementModal(false);
          setSelectedFamily(null);
        }}
        title={`إضافة صرف - ${selectedFamily?.husbandName}`}
        size="md"
      >
        <DisbursementModal
          onSubmit={handleAddDisbursement}
          onCancel={() => {
            setShowDisbursementModal(false);
            setSelectedFamily(null);
          }}
        />
      </Modal>

      {/* Family Details Modal */}
      {showDetailsModal && (
        <FamilyDetailsModal
          family={selectedFamily}
          disbursements={disbursements}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedFamily(null);
          }}
        />
      )}
    </div>
  );
};

export default People;
