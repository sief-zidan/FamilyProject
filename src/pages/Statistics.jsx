import React, { useMemo } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Users, DollarSign, Gift, TrendingUp, Calendar } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { formatCurrency } from '../utils/storage';
import Card from '../components/Card';
import './Statistics.css';

const Statistics = () => {
  const [families] = useLocalStorage('families', []);
  const [expenses] = useLocalStorage('expenses', []);
  const [donations] = useLocalStorage('donations', []);
  const [disbursements] = useLocalStorage('disbursements', []);

  // Calculate statistics
  const stats = useMemo(() => {
    const totalFamilies = families.length;
    const totalChildren = families.reduce((sum, f) => sum + (f.children?.length || 0), 0);
    const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
    const totalDonations = donations
      .filter(d => d.type === 'money')
      .reduce((sum, d) => sum + Number(d.amount), 0);
    const totalDisbursements = disbursements.filter(d => d.type === 'money').length;

    // Current month data
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyExpenses = expenses.filter(e => {
      const date = new Date(e.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    }).reduce((sum, e) => sum + Number(e.amount), 0);

    const monthlyDonations = donations.filter(d => {
      const date = new Date(d.date);
      return d.type === 'money' && date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    }).reduce((sum, d) => sum + Number(d.amount), 0);

    return {
      totalFamilies,
      totalChildren,
      totalExpenses,
      totalDonations,
      totalDisbursements,
      monthlyExpenses,
      monthlyDonations,
      balance: totalDonations - totalExpenses
    };
  }, [families, expenses, donations, disbursements]);

  // Expense chart data by category
  const expensesByCategory = useMemo(() => {
    const categories = {};
    expenses.forEach(exp => {
      categories[exp.category] = (categories[exp.category] || 0) + Number(exp.amount);
    });
    return Object.entries(categories).map(([name, value]) => ({
      name: getCategoryLabel(name),
      value
    }));
  }, [expenses]);

  // Monthly trend data (last 6 months)
  const monthlyTrend = useMemo(() => {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const month = date.getMonth();
      const year = date.getFullYear();
      
      const monthExpenses = expenses.filter(e => {
        const eDate = new Date(e.date);
        return eDate.getMonth() === month && eDate.getFullYear() === year;
      }).reduce((sum, e) => sum + Number(e.amount), 0);

      const monthDonations = donations.filter(d => {
        const dDate = new Date(d.date);
        return d.type === 'money' && dDate.getMonth() === month && dDate.getFullYear() === year;
      }).reduce((sum, d) => sum + Number(d.amount), 0);

      months.push({
        month: date.toLocaleDateString('ar-EG', { month: 'short' }),
        expenses: monthExpenses,
        donations: monthDonations
      });
    }
    return months;
  }, [expenses, donations]);

  const COLORS = ['#8b5cf6', '#ec4899', '#22d3ee', '#10b981', '#f59e0b', '#ef4444'];

  function getCategoryLabel(category) {
    const labels = {
      operational: 'تشغيلية',
      rent: 'إيجار',
      utilities: 'خدمات',
      salaries: 'رواتب',
      supplies: 'مستلزمات',
      maintenance: 'صيانة',
      other: 'أخرى'
    };
    return labels[category] || category;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">الإحصائيات</h1>
          <p className="page-subtitle">نظرة عامة على الأداء والبيانات</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="stats-overview">
        <div className="stat-box glass">
          <div className="stat-icon-wrapper" style={{ background: 'linear-gradient(135deg, #8b5cf6, #ec4899)' }}>
            <Users size={28} />
          </div>
          <div className="stat-info">
            <p className="stat-label">إجمالي الأسر</p>
            <p className="stat-number">{stats.totalFamilies}</p>
            <p className="stat-detail">{stats.totalChildren} فرد</p>
          </div>
        </div>

        <div className="stat-box glass">
          <div className="stat-icon-wrapper" style={{ background: 'linear-gradient(135deg, #ef4444, #f59e0b)' }}>
            <DollarSign size={28} />
          </div>
          <div className="stat-info">
            <p className="stat-label">إجمالي المصروفات</p>
            <p className="stat-number">{formatCurrency(stats.totalExpenses)}</p>
            <p className="stat-detail">هذا الشهر: {formatCurrency(stats.monthlyExpenses)}</p>
          </div>
        </div>

        <div className="stat-box glass">
          <div className="stat-icon-wrapper" style={{ background: 'linear-gradient(135deg, #10b981, #22d3ee)' }}>
            <Gift size={28} />
          </div>
          <div className="stat-info">
            <p className="stat-label">إجمالي التبرعات</p>
            <p className="stat-number">{formatCurrency(stats.totalDonations)}</p>
            <p className="stat-detail">هذا الشهر: {formatCurrency(stats.monthlyDonations)}</p>
          </div>
        </div>

        <div className="stat-box glass">
          <div className="stat-icon-wrapper" style={{ background: stats.balance >= 0 ? 'linear-gradient(135deg, #10b981, #22d3ee)' : 'linear-gradient(135deg, #ef4444, #f59e0b)' }}>
            <TrendingUp size={28} />
          </div>
          <div className="stat-info">
            <p className="stat-label">الرصيد</p>
            <p className={`stat-number ${stats.balance >= 0 ? 'positive' : 'negative'}`}>
              {formatCurrency(Math.abs(stats.balance))}
            </p>
            <p className="stat-detail">{stats.balance >= 0 ? 'فائض' : 'عجز'}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        {/* Expenses by Category */}
        <Card title="المصروفات حسب الفئة" className="chart-card">
          {expensesByCategory.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expensesByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expensesByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="chart-empty">
              <p>لا توجد بيانات للعرض</p>
            </div>
          )}
        </Card>

        {/* Monthly Trend */}
        <Card title="التوجه الشهري (آخر 6 أشهر)" className="chart-card">
          {monthlyTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyTrend}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
                <Bar dataKey="donations" fill="#10b981" name="التبرعات" />
                <Bar dataKey="expenses" fill="#ef4444" name="المصروفات" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="chart-empty">
              <p>لا توجد بيانات للعرض</p>
            </div>
          )}
        </Card>
      </div>

      {/* Monthly Summary */}
      <Card title="ملخص الشهر الحالي" className="monthly-summary">
        <div className="summary-content">
          <div className="summary-row">
            <span className="summary-label">
              <Calendar size={18} />
              الشهر
            </span>
            <span className="summary-value">
              {new Date().toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' })}
            </span>
          </div>
          <div className="summary-row">
            <span className="summary-label">التبرعات</span>
            <span className="summary-value positive">{formatCurrency(stats.monthlyDonations)}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">المصروفات</span>
            <span className="summary-value negative">{formatCurrency(stats.monthlyExpenses)}</span>
          </div>
          <div className="summary-row total">
            <span className="summary-label">الصافي</span>
            <span className={`summary-value ${stats.monthlyDonations - stats.monthlyExpenses >= 0 ? 'positive' : 'negative'}`}>
              {formatCurrency(Math.abs(stats.monthlyDonations - stats.monthlyExpenses))}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Statistics;
