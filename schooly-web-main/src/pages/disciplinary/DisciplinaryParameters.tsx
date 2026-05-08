import { useState } from 'react';
import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

interface Parameter {
  id: string;
  name: string;
  category: string;
  status: 'ACTIVE' | 'DRAFT' | 'INACTIVE';
  icon: string;
}

const initialParameters: Parameter[] = [
  {
    id: '1',
    name: 'Punctuality',
    category: 'Attendance',
    status: 'ACTIVE',
    icon: 'schedule',
  },
  {
    id: '2',
    name: 'Discipline',
    category: 'Behavioral',
    status: 'ACTIVE',
    icon: 'verified_user',
  },
  {
    id: '3',
    name: 'Academic Integrity',
    category: 'Ethics',
    status: 'DRAFT',
    icon: 'school',
  },
  {
    id: '4',
    name: 'Team Cooperation',
    category: 'Social',
    status: 'ACTIVE',
    icon: 'group',
  },
];

const categories = ['Attendance', 'Behavioral', 'Ethics', 'Social'];

const categoryIcons: Record<string, string> = {
  'Attendance': 'schedule',
  'Behavioral': 'verified_user',
  'Ethics': 'school',
  'Social': 'group',
};

export function DisciplinaryParameters() {
  const [parameters] = useState<Parameter[]>(initialParameters);
  const [paramName, setParamName] = useState('');
  const [category, setCategory] = useState('');
  const [toast, setToast] = useState(false);

  const showToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  const handleSaveParameter = () => {
    if (!paramName.trim()) return;
    setParamName('');
    setCategory('');
    showToast();
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2 text-xs text-on-surface-variant font-medium mb-3">
          <span>Disciplinary</span>
          <Icon name="chevron_right" className="text-sm" />
          <span className="text-on-surface font-bold">Parameters</span>
        </div>
        <h1 className="text-5xl font-black text-on-surface mb-2 tracking-tight">Disciplinary Manager</h1>
        <p className="text-on-surface-variant max-w-3xl text-sm leading-relaxed">
          Define the fundamental metrics and behavioral standards used for assessing student conduct and disciplinary evaluations across the institution.
        </p>
      </div>

      {/* Form and Table Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Form */}
        <div className="lg:col-span-4">
          <Card className="p-8 border-none shadow-md h-fit">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center">
                <Icon name="add_circle" className="text-primary text-lg" />
              </div>
              <h2 className="text-base font-bold text-on-surface">New Parameter</h2>
            </div>

            <div className="space-y-6">
              {/* Parameter Name */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                  Parameter Name
                </label>
                <input
                  type="text"
                  placeholder="Punctuality"
                  value={paramName}
                  onChange={(e) => setParamName(e.target.value)}
                  className="w-full bg-surface-container-low border-none rounded-xl py-3.5 px-5 text-sm font-medium text-on-surface placeholder-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                  Category (OPTIONAL)
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-surface-container-low border-none rounded-xl py-3.5 px-5 text-sm font-medium text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Save Button */}
              <Button
                onClick={handleSaveParameter}
                className="w-full mt-8 py-3 font-semibold"
                icon="check_circle"
              >
                Save Parameter
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Column - Table */}
        <div className="lg:col-span-8">
          <Card className="border-none shadow-md overflow-hidden">
            {/* Table Header */}
            <div className="p-8 border-b border-surface-container-high flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center">
                  <Icon name="list" className="text-primary text-lg" />
                </div>
                <h2 className="text-base font-bold text-on-surface">Configured Parameters</h2>
              </div>
              <div className="flex items-center gap-3">
                <button className="p-2 hover:bg-surface-container-low rounded-lg transition-colors group">
                  <Icon name="tune" className="text-on-surface-variant text-lg group-hover:text-primary" />
                </button>
                <button className="p-2 hover:bg-surface-container-low rounded-lg transition-colors group">
                  <Icon name="download" className="text-on-surface-variant text-lg group-hover:text-primary" />
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-surface-container-high bg-surface-container-highest/30">
                    <th className="text-left py-4 px-8 text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                      Parameter Name
                    </th>
                    <th className="text-left py-4 px-8 text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                      Category
                    </th>
                    <th className="text-left py-4 px-8 text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                      Status
                    </th>
                    <th className="text-center py-4 px-8 text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {parameters.map((param) => (
                    <tr key={param.id} className="border-b border-surface-container-low hover:bg-surface-container-low/50 transition-colors">
                      <td className="py-5 px-8">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center flex-shrink-0">
                            <Icon name={categoryIcons[param.category]} className="text-on-surface-variant text-lg" />
                          </div>
                          <span className="font-semibold text-sm text-on-surface">{param.name}</span>
                        </div>
                      </td>
                      <td className="py-5 px-8">
                        <span className="text-sm text-on-surface-variant font-medium">{param.category}</span>
                      </td>
                      <td className="py-5 px-8">
                        <Badge
                          variant={
                            param.status === 'ACTIVE'
                              ? 'tertiary'
                              : param.status === 'DRAFT'
                                ? 'secondary'
                                : 'error'
                          }
                        >
                          {param.status}
                        </Badge>
                      </td>
                      <td className="py-5 px-8">
                        <div className="flex items-center justify-center gap-2">
                          <button className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-primary/10 transition-all group">
                            <Icon name="edit" className="text-primary text-lg" />
                          </button>
                          <button className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-error/10 transition-all group">
                            <Icon name="delete" className="text-error text-lg" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="px-8 py-6 border-t border-surface-container-high flex items-center justify-between bg-surface-container-highest/30">
              <span className="text-xs text-on-surface-variant font-medium">Showing 4 of 12 registered parameters</span>
              <div className="flex items-center gap-1">
                <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container-low transition-colors disabled:opacity-40 disabled:cursor-not-allowed" disabled>
                  <Icon name="chevron_left" className="text-lg text-on-surface-variant" />
                </button>
                <span className="px-3 py-1 text-xs font-semibold text-on-surface">1</span>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container-low transition-colors">
                  <Icon name="chevron_right" className="text-lg text-on-surface-variant" />
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {/* Standardized Rules */}
        <Card className="p-6 border-none shadow-md">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 flex items-center justify-center flex-shrink-0">
              <Icon name="rule" className="text-blue-600 text-2xl" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-on-surface mb-1">Standardized Rules</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Parameters ensure consistent disciplinary assessment across all educational departments
              </p>
            </div>
          </div>
        </Card>

        {/* Administrative Lock */}
        <Card className="p-6 border-none shadow-md">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500/10 to-red-500/5 flex items-center justify-center flex-shrink-0">
              <Icon name="lock" className="text-red-600 text-2xl" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-on-surface mb-1">Administrative Lock</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Only authorized administrators can modify these parameters to maintain institutional integrity
              </p>
            </div>
          </div>
        </Card>

        {/* Data Insights */}
        <Card className="p-6 border-none shadow-md">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/10 to-amber-500/5 flex items-center justify-center flex-shrink-0">
              <Icon name="insights" className="text-amber-600 text-2xl" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-on-surface mb-1">Data Insights</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Changing parameters will retrospectively affect behavioral trends and reporting
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Toast Notification */}
      <div
        className={`fixed bottom-6 right-6 flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl transition-all duration-500 z-50 ${
          toast ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <p className="text-xs font-bold">Parameter Saved</p>
          <p className="text-[11px] text-slate-400">Your changes have been recorded</p>
        </div>
      </div>
    </div>
  );
}

