'use client'

import { useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Eye, Pencil, Trash2, ArrowUpDown, Search, Filter, FileDown } from 'lucide-react'
import { deleteEmployee, updateEmployee } from '@/app/actions'
import { useRouter } from 'next/navigation'
import { departmentData } from '@/lib/department-data'
import { locationData } from '@/lib/location-data'

interface Employee {
  id: string
  firstName: string
  lastName: string
  gender: string | null
  age: number | null
  educationLevel: string | null
  position: string
  department: string
  cluster: string
  province: string
  createdAt: Date
  // Add other fields as needed for view/edit
  technicalSkillsResponse?: string | null
}

export function SubmissionsTable({ employees, currentUserRole }: { employees: Employee[], currentUserRole: string }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState<{ key: keyof Employee, direction: 'asc' | 'desc' } | null>(null)
  const [selectedCluster, setSelectedCluster] = useState<string | null>(null)
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null)
  
  // Modal states
  const [viewEmployee, setViewEmployee] = useState<Employee | null>(null)
  const [editEmployee, setEditEmployee] = useState<Employee | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const router = useRouter()

  // Extract unique values for filters
  const clusters = Array.from(new Set(employees.map(e => e.cluster))).filter(Boolean)
  const departments = Array.from(new Set(employees.map(e => e.department))).filter(Boolean)

  // Filter and Sort Logic
  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = 
      `${employee.firstName} ${employee.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.cluster.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCluster = selectedCluster ? employee.cluster === selectedCluster : true
    const matchesDepartment = selectedDepartment ? employee.department === selectedDepartment : true

    return matchesSearch && matchesCluster && matchesDepartment
  }).sort((a, b) => {
    if (!sortConfig) return 0
    const aValue = a[sortConfig.key]
    const bValue = b[sortConfig.key]
    
    if ((aValue as any) < (bValue as any)) return sortConfig.direction === 'asc' ? -1 : 1
    if ((aValue as any) > (bValue as any)) return sortConfig.direction === 'asc' ? 1 : -1
    return 0
  })

  const handleSort = (key: keyof Employee) => {
    setSortConfig(current => ({
      key,
      direction: current?.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }))
  }

  const handleDelete = async () => {
    if (!deleteId) return
    setIsDeleting(true)
    await deleteEmployee(deleteId)
    setIsDeleting(false)
    setDeleteId(null)
    router.refresh()
  }

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!editEmployee) return
    
    const formData = new FormData(e.currentTarget)
    await updateEmployee(editEmployee.id, formData)
    setEditEmployee(null)
    router.refresh()
  }

  const handleEditFieldChange = (field: keyof Employee, value: any) => {
    if (!editEmployee) return
    setEditEmployee({ ...editEmployee, [field]: value })
  }

  const canManage = ['ADMIN', 'MANAGER'].includes(currentUserRole)

  const handleExport = () => {
    const params = new URLSearchParams()
    if (searchTerm) params.append('search', searchTerm)
    if (selectedCluster) params.append('cluster', selectedCluster)
    if (selectedDepartment) params.append('department', selectedDepartment)
    
    window.location.href = `/api/export?${params.toString()}`
  }

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search records..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2 w-full sm:w-auto">
                <Filter className="h-4 w-4" />
                Cluster {selectedCluster && `(${selectedCluster.slice(0, 10)}...)`}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 max-h-64 overflow-y-auto">
              <DropdownMenuCheckboxItem
                checked={selectedCluster === null}
                onCheckedChange={() => setSelectedCluster(null)}
              >
                All Clusters
              </DropdownMenuCheckboxItem>
              {clusters.map(cluster => (
                <DropdownMenuCheckboxItem
                  key={cluster}
                  checked={selectedCluster === cluster}
                  onCheckedChange={() => setSelectedCluster(selectedCluster === cluster ? null : cluster)}
                >
                  {cluster}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2 w-full sm:w-auto">
                <Filter className="h-4 w-4" />
                Department {selectedDepartment && `(${selectedDepartment.slice(0, 10)}...)`}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 max-h-64 overflow-y-auto">
              <DropdownMenuCheckboxItem
                checked={selectedDepartment === null}
                onCheckedChange={() => setSelectedDepartment(null)}
              >
                All Departments
              </DropdownMenuCheckboxItem>
              {departments.map(dept => (
                <DropdownMenuCheckboxItem
                  key={dept}
                  checked={selectedDepartment === dept}
                  onCheckedChange={() => setSelectedDepartment(selectedDepartment === dept ? null : dept)}
                >
                  {dept}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {canManage && (
            <Button variant="outline" className="gap-2 w-full sm:w-auto shadow-sm bg-white hover:bg-slate-50 border-slate-200" onClick={handleExport}>
                <FileDown className="h-4 w-4 text-green-600" />
                Export CSV
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border shadow-sm">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="w-[50px] font-bold text-gray-700">#</TableHead>
              <TableHead className="cursor-pointer font-bold text-gray-700" onClick={() => handleSort('firstName')}>
                <div className="flex items-center gap-1">Name <ArrowUpDown className="h-3 w-3" /></div>
              </TableHead>
              <TableHead className="font-bold text-gray-700">Gender</TableHead>
              <TableHead className="font-bold text-gray-700">Age</TableHead>
              <TableHead className="font-bold text-gray-700">Education</TableHead>
              <TableHead className="cursor-pointer font-bold text-gray-700" onClick={() => handleSort('position')}>
                <div className="flex items-center gap-1">Position <ArrowUpDown className="h-3 w-3" /></div>
              </TableHead>
              <TableHead className="font-bold text-gray-700">Department</TableHead>
              <TableHead className="font-bold text-gray-700">Cluster</TableHead>
              <TableHead className="font-bold text-gray-700">Province</TableHead>
              <TableHead className="font-bold text-gray-700">Date</TableHead>
              <TableHead className="text-right font-bold text-gray-700">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEmployees.length === 0 ? (
              <TableRow>
                <TableCell colSpan={11} className="h-64 text-center">
                  <div className="flex flex-col items-center justify-center text-muted-foreground space-y-3">
                    <div className="p-4 bg-slate-100 rounded-full">
                        <Search className="h-8 w-8 text-slate-400" />
                    </div>
                    <p className="text-lg font-medium text-gray-900">No records found</p>
                    <p className="text-sm">Try adjusting your filters or search terms.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredEmployees.map((employee, index) => (
                <TableRow key={employee.id} className="hover:bg-slate-50 transition-colors">
                  <TableCell className="font-medium text-gray-500">{index + 1}</TableCell>
                  <TableCell className="font-semibold text-gray-900">{employee.firstName} {employee.lastName}</TableCell>
                  <TableCell>{employee.gender}</TableCell>
                  <TableCell>{employee.age}</TableCell>
                  <TableCell>{employee.educationLevel}</TableCell>
                  <TableCell className="max-w-[150px] truncate" title={employee.position}>{employee.position}</TableCell>
                  <TableCell className="max-w-[150px] truncate" title={employee.department}>{employee.department}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20 max-w-[120px] truncate" title={employee.cluster}>
                        {employee.cluster}
                    </span>
                  </TableCell>
                  <TableCell>{employee.province}</TableCell>
                  <TableCell className="whitespace-nowrap text-gray-500">{new Date(employee.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50" onClick={() => setViewEmployee(employee)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      {canManage && (
                        <>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-amber-600 hover:text-amber-700 hover:bg-amber-50" onClick={() => setEditEmployee(employee)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => setDeleteId(employee.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* View Dialog */}
      <Dialog open={!!viewEmployee} onOpenChange={(open) => !open && setViewEmployee(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Employee Record</DialogTitle>
            <DialogDescription>Detailed view of submitted information.</DialogDescription>
          </DialogHeader>
          {viewEmployee && (
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <Label className="text-muted-foreground">Full Name</Label>
                    <div className="font-medium">{viewEmployee.firstName} {viewEmployee.lastName}</div>
                </div>
                <div className="space-y-1">
                    <Label className="text-muted-foreground">Gender</Label>
                    <div className="font-medium">{viewEmployee.gender}</div>
                </div>
                <div className="space-y-1">
                    <Label className="text-muted-foreground">Age</Label>
                    <div className="font-medium">{viewEmployee.age}</div>
                </div>
                <div className="space-y-1">
                    <Label className="text-muted-foreground">Education</Label>
                    <div className="font-medium">{viewEmployee.educationLevel}</div>
                </div>
                <div className="space-y-1">
                    <Label className="text-muted-foreground">Position</Label>
                    <div className="font-medium">{viewEmployee.position}</div>
                </div>
                <div className="space-y-1">
                    <Label className="text-muted-foreground">Department</Label>
                    <div className="font-medium">{viewEmployee.department}</div>
                </div>
                <div className="col-span-2 space-y-1">
                    <Label className="text-muted-foreground">Cluster</Label>
                    <div className="font-medium">{viewEmployee.cluster}</div>
                </div>
                <div className="space-y-1">
                    <Label className="text-muted-foreground">Province</Label>
                    <div className="font-medium">{viewEmployee.province}</div>
                </div>
                <div className="space-y-1">
                    <Label className="text-muted-foreground">Date Submitted</Label>
                    <div className="font-medium">{new Date(viewEmployee.createdAt).toLocaleDateString('en-GB')}</div>
                </div>
                {viewEmployee.technicalSkillsResponse && (
                  <div className="col-span-2 mt-4 space-y-2">
                    <Label className="text-lg font-semibold text-primary">Technical Skills Assessment</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-muted/30 p-4 rounded-lg border">
                      {Object.entries(JSON.parse(viewEmployee.technicalSkillsResponse)).map(([key, value]) => (
                        <div key={key} className="space-y-1">
                          <Label className="text-muted-foreground text-xs uppercase tracking-wider">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </Label>
                          <div className="font-medium">{String(value)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={!!editEmployee} onOpenChange={(open) => !open && setEditEmployee(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Record</DialogTitle>
            <DialogDescription>Update employee information.</DialogDescription>
          </DialogHeader>
          {editEmployee && (
            <form onSubmit={handleUpdate} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input 
                            id="firstName" 
                            name="firstName" 
                            value={editEmployee.firstName} 
                            onChange={(e) => handleEditFieldChange('firstName', e.target.value)}
                            required 
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input 
                            id="lastName" 
                            name="lastName" 
                            value={editEmployee.lastName} 
                            onChange={(e) => handleEditFieldChange('lastName', e.target.value)}
                            required 
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="gender">Gender</Label>
                        <Select 
                            name="gender" 
                            value={editEmployee.gender || ''} 
                            onValueChange={(val) => handleEditFieldChange('gender', val)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select Gender" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Male">Male</SelectItem>
                                <SelectItem value="Female">Female</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="age">Age</Label>
                        <Input 
                            id="age" 
                            name="age" 
                            type="number" 
                            value={editEmployee.age || ''} 
                            onChange={(e) => handleEditFieldChange('age', e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="educationLevel">Education</Label>
                         <Select 
                            name="educationLevel" 
                            value={editEmployee.educationLevel || ''} 
                            onValueChange={(val) => handleEditFieldChange('educationLevel', val)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select Qualification" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ECE">ECE</SelectItem>
                                <SelectItem value="Primary">Primary</SelectItem>
                                <SelectItem value="Secondary">Secondary</SelectItem>
                                <SelectItem value="Tertiary">Tertiary</SelectItem>
                                <SelectItem value="Vocational - National Foundation Certificate">Vocational - National Foundation Certificate</SelectItem>
                                <SelectItem value="Vocational - Certificate">Vocational - Certificate</SelectItem>
                                <SelectItem value="Vocational - Apprenticeship/Teacher College">Vocational - Apprenticeship/Teacher College</SelectItem>
                                <SelectItem value="Higher National Diploma / Bachelor / Bachelor Honours">Higher National Diploma / Bachelor / Bachelor Honours</SelectItem>
                                <SelectItem value="Master/ Doctorate Medical Courses">Master/ Doctorate Medical Courses</SelectItem>
                                <SelectItem value="Doctorate">Doctorate</SelectItem>
                                <SelectItem value="None">None</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="col-span-1 md:col-span-2 space-y-2">
                        <Label htmlFor="cluster">Cluster</Label>
                        <Select 
                            name="cluster" 
                            value={editEmployee.cluster} 
                            onValueChange={(val) => handleEditFieldChange('cluster', val)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select Cluster" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Extension & Advisory Services">Extension & Advisory Services</SelectItem>
                                <SelectItem value="Research, Innovation & Education">Research, Innovation & Education</SelectItem>
                                <SelectItem value="Veterinary & Animal Health Services">Veterinary & Animal Health Services</SelectItem>
                                <SelectItem value="Engineering, Infrastructure & Technical Services">Engineering, Infrastructure & Technical Services</SelectItem>
                                <SelectItem value="Business Development, Markets & Value Chains">Business Development, Markets & Value Chains</SelectItem>
                                <SelectItem value="Land Administration, Planning & Mapping">Land Administration, Planning & Mapping</SelectItem>
                                <SelectItem value="Corporate, Governance & Support Services">Corporate, Governance & Support Services</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="department">Department</Label>
                         <Select 
                            name="department" 
                            value={editEmployee.department} 
                            onValueChange={(val) => {
                                handleEditFieldChange('department', val);
                                handleEditFieldChange('position', ''); // Reset position
                            }}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select Department" />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.keys(departmentData).map((dept) => (
                                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="position">Position</Label>
                         <Select 
                            name="position" 
                            value={editEmployee.position} 
                            onValueChange={(val) => handleEditFieldChange('position', val)}
                            disabled={!editEmployee.department}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select Position" />
                            </SelectTrigger>
                            <SelectContent>
                                {editEmployee.department && departmentData[editEmployee.department]?.map((pos) => (
                                    <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="province">Province</Label>
                        <Select 
                            name="province" 
                            value={editEmployee.province} 
                            onValueChange={(val) => handleEditFieldChange('province', val)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select Province" />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.keys(locationData).map((prov) => (
                                    <SelectItem key={prov} value={prov}>{prov}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setEditEmployee(null)}>Cancel</Button>
                    <Button type="submit">Save Changes</Button>
                </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Delete Record</DialogTitle>
                <DialogDescription>
                    Are you sure you want to delete this record? This action cannot be undone.
                </DialogDescription>
            </DialogHeader>
            <DialogFooter>
                <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
                <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
                    {isDeleting ? 'Deleting...' : 'Delete'}
                </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
