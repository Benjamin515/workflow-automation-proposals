import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Truck, 
  Bell, 
  MapPin, 
  Package, 
  CheckCircle, 
  MessageSquare, 
  BarChart3,
  Zap
} from 'lucide-react';

interface Process {
  name: string;
  reason: string;
  system: string;
  icon: React.ReactNode;
  color: string;
}

const processes: Process[] = [
  {
    name: 'Work order & FSM scheduling',
    reason: 'Reduces truck‑rolls; optimises routing',
    system: 'Field Service Management (FSM) with dynamic dispatch',
    icon: <Truck className="size-5" />,
    color: 'text-blue-600'
  },
  {
    name: 'NOC alarm → ticket → dispatch',
    reason: 'Faster MTTR; consistent escalation',
    system: 'Integrated NOC ticketing + automated escalation',
    icon: <Bell className="size-5" />,
    color: 'text-red-600'
  },
  {
    name: 'Site survey capture',
    reason: 'Standardises data; speeds design',
    system: 'Mobile survey app with photo/RF upload',
    icon: <MapPin className="size-5" />,
    color: 'text-green-600'
  },
  {
    name: 'Inventory & RMA',
    reason: 'Prevents stockouts; tracks costs',
    system: 'Parts inventory + automated reorder rules',
    icon: <Package className="size-5" />,
    color: 'text-purple-600'
  },
  {
    name: 'Commissioning & QA',
    reason: 'Ensures consistent acceptance',
    system: 'Digital checklists, automated test logs',
    icon: <CheckCircle className="size-5" />,
    color: 'text-teal-600'
  },
  {
    name: 'Customer communications',
    reason: 'Improves CSAT',
    system: 'Automated SMS/email updates + portal',
    icon: <MessageSquare className="size-5" />,
    color: 'text-orange-600'
  },
  {
    name: 'Reporting & revenue reconciliation',
    reason: 'Accurate billing & KPI tracking',
    system: 'BI dashboards, SLA & revenue reports',
    icon: <BarChart3 className="size-5" />,
    color: 'text-indigo-600'
  }
];

export function AutomationOpportunities() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      {/* Header */}
      <div className="mb-12 text-center">
        <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-blue-100 rounded-full">
          <Zap className="size-5 text-blue-600" />
          <span className="text-sm text-blue-700">Process Automation</span>
        </div>
        <h1 className="text-4xl mb-4">
          Automation Opportunities
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Identify and prioritize processes that are prime candidates for software design and automation
        </p>
      </div>

      {/* Process Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {processes.map((process, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-slate-200">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <div className={`p-3 rounded-lg bg-slate-50 ${process.color}`}>
                  {process.icon}
                </div>
                <Badge variant="secondary" className="text-xs">
                  High Priority
                </Badge>
              </div>
              <CardTitle className="text-xl">
                {process.name}
              </CardTitle>
              <CardDescription className="text-sm">
                {process.reason}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-xs text-slate-500 uppercase tracking-wide">
                  Suggested System
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {process.system}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-2xl text-blue-900">
              7
            </CardTitle>
            <CardDescription className="text-blue-700">
              Total Processes
            </CardDescription>
          </CardHeader>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-2xl text-green-900">
              100%
            </CardTitle>
            <CardDescription className="text-green-700">
              Automation Potential
            </CardDescription>
          </CardHeader>
        </Card>
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-2xl text-purple-900">
              High
            </CardTitle>
            <CardDescription className="text-purple-700">
              Impact Rating
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
