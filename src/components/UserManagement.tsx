import { useState } from 'react';
import { User, UserRole } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Plus, Search, Edit, Trash2, UserCheck } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

export function UserManagement() {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock users data
  const users: User[] = [
    {
      id: '1',
      name: 'Admin User',
      email: 'admin@maintenance.com',
      role: 'admin',
    },
    {
      id: '2',
      name: 'John Smith',
      email: 'john.smith@maintenance.com',
      role: 'technician',
    },
    {
      id: '3',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@maintenance.com',
      role: 'technician',
    },
    {
      id: '4',
      name: 'Mike Davis',
      email: 'mike.davis@maintenance.com',
      role: 'technician',
    },
    {
      id: '5',
      name: 'Viewer User',
      email: 'viewer@maintenance.com',
      role: 'viewer',
    },
    {
      id: '6',
      name: 'Emily Brown',
      email: 'emily.brown@maintenance.com',
      role: 'viewer',
    },
  ];

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleBadgeVariant = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return 'destructive';
      case 'technician':
        return 'default';
      case 'viewer':
        return 'secondary';
    }
  };

  const getRoleDescription = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return 'Full access to all features';
      case 'technician':
        return 'Can manage equipment and log maintenance';
      case 'viewer':
        return 'Read-only access';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>User Management</h2>
          <p className="text-gray-600">Manage users and their access roles</p>
        </div>
        <Button>
          <Plus size={16} />
          Add User
        </Button>
      </div>

      {/* Role Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Admin</CardTitle>
              <Badge variant="destructive">admin</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 text-sm">Full access to all features including user management</p>
            <p className="text-gray-900 mt-2">
              {users.filter((u) => u.role === 'admin').length} user(s)
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Technician</CardTitle>
              <Badge variant="default">technician</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 text-sm">Can manage equipment and log maintenance activities</p>
            <p className="text-gray-900 mt-2">
              {users.filter((u) => u.role === 'technician').length} user(s)
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Viewer</CardTitle>
              <Badge variant="secondary">viewer</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 text-sm">Read-only access to view equipment and maintenance logs</p>
            <p className="text-gray-900 mt-2">
              {users.filter((u) => u.role === 'viewer').length} user(s)
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Search users by name, email, or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
          <CardDescription>Manage user accounts and permissions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Permissions</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <UserCheck className="text-blue-600" size={20} />
                        </div>
                        <span>{user.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge variant={getRoleBadgeVariant(user.role)}>{user.role}</Badge>
                    </TableCell>
                    <TableCell className="text-gray-600 text-sm">
                      {getRoleDescription(user.role)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm">
                          <Edit size={16} />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 size={16} />
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {filteredUsers.length === 0 && (
            <div className="py-12 text-center text-gray-500">
              No users found matching your search.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
