import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { 
  Package, 
  Wrench, 
  Truck, 
  ClipboardList,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Activity
} from 'lucide-react';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

export function Dashboard() {
  const stats = [
    {
      title: 'Total Assets',
      value: '24',
      change: '+12%',
      trend: 'up',
      icon: Truck,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Active Maintenance',
      value: '5',
      change: '-8%',
      trend: 'down',
      icon: Wrench,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
    {
      title: 'Spare Parts',
      value: '156',
      change: '+23%',
      trend: 'up',
      icon: Package,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      title: 'Job Orders',
      value: '12',
      change: '+5%',
      trend: 'up',
      icon: ClipboardList,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
    },
  ];

  const recentMaintenance = [
    { id: 'MT001', asset: 'Truck Mixer TM-01', type: 'Preventive', status: 'In Progress', priority: 'high', progress: 65 },
    { id: 'MT002', asset: 'Wheel Loader WL-03', type: 'Corrective', status: 'Pending', priority: 'medium', progress: 30 },
    { id: 'MT003', asset: 'Batching Plant BP-01', type: 'Preventive', status: 'Completed', priority: 'low', progress: 100 },
    { id: 'MT004', asset: 'Truck MX-05', type: 'Corrective', status: 'In Progress', priority: 'high', progress: 45 },
  ];

  const getPriorityBadge = (priority: string) => {
    const variants = {
      high: 'bg-red-100 text-red-700 border-red-200',
      medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      low: 'bg-green-100 text-green-700 border-green-200',
    };
    return variants[priority as keyof typeof variants];
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle2 size={18} className="text-green-600" />;
      case 'In Progress':
        return <Clock size={18} className="text-blue-600" />;
      default:
        return <AlertTriangle size={18} className="text-yellow-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Dashboard Overview
          </h2>
          <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
        </div>
        <Badge className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0 px-4 py-2">
          <Activity size={16} className="mr-2" />
          Live Data
        </Badge>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
          return (
            <Card 
              key={index} 
              className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 rounded-full -mr-16 -mt-16`}></div>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm text-gray-600">{stat.title}</CardTitle>
                  <div className={`${stat.bgColor} p-3 rounded-xl`}>
                    <Icon className={stat.iconColor} size={20} />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl mb-2">{stat.value}</p>
                    <div className={`flex items-center gap-1 text-sm ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <TrendIcon size={16} />
                      <span>{stat.change} from last month</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Maintenance */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-lg">
                  <Wrench className="text-white" size={18} />
                </div>
                Recent Maintenance
              </CardTitle>
              <Badge variant="secondary">4 Active</Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {recentMaintenance.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all duration-200 bg-white"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {getStatusIcon(item.status)}
                        <p className="text-sm text-gray-500">{item.id}</p>
                      </div>
                      <p className="mb-1">{item.asset}</p>
                      <p className="text-sm text-gray-600">{item.type}</p>
                    </div>
                    <Badge className={`${getPriorityBadge(item.priority)} border`}>
                      {item.priority}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="text-blue-600">{item.progress}%</span>
                    </div>
                    <Progress value={item.progress} className="h-2" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Asset Status */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-2 rounded-lg">
                  <Truck className="text-white" size={18} />
                </div>
                Asset Status
              </CardTitle>
              <Badge variant="secondary">24 Total</Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm text-gray-700">Operational</span>
                  </div>
                  <span>18 units</span>
                </div>
                <Progress value={75} className="h-2 bg-gray-100" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-sm text-gray-700">Under Maintenance</span>
                  </div>
                  <span>5 units</span>
                </div>
                <Progress value={20} className="h-2 bg-gray-100" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-sm text-gray-700">Out of Service</span>
                  </div>
                  <span>1 unit</span>
                </div>
                <Progress value={5} className="h-2 bg-gray-100" />
              </div>

              <div className="pt-4 border-t mt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Trucks</p>
                    <p className="text-2xl text-blue-700">12</p>
                  </div>
                  <div className="bg-purple-50 rounded-xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Mixers</p>
                    <p className="text-2xl text-purple-700">6</p>
                  </div>
                  <div className="bg-orange-50 rounded-xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Loaders</p>
                    <p className="text-2xl text-orange-700">4</p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-4">
                    <p className="text-sm text-gray-600 mb-1">Plants</p>
                    <p className="text-2xl text-green-700">2</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}