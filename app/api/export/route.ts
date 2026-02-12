import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import { verifySession } from '@/lib/auth';
import { Prisma } from '@prisma/client';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('admin_session')?.value;
  const session = sessionToken ? await verifySession(sessionToken) : null;

  if (!session || !['ADMIN', 'MANAGER'].includes(session.role as string)) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  try {
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get('search');
    const cluster = searchParams.get('cluster');
    const department = searchParams.get('department');

    // Build filter conditions
    const where: Prisma.EmployeeWhereInput = {};

    if (search) {
      where.OR = [
        { firstName: { contains: search } },
        { lastName: { contains: search } },
        { position: { contains: search } },
        { department: { contains: search } },
        { cluster: { contains: search } },
      ];
    }

    if (cluster) {
      where.cluster = cluster;
    }

    if (department) {
      where.department = department;
    }

    const employees = await prisma.employee.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    // Define CSV headers - Including ALL fields from schema
    const headers = [
      'ID',
      'First Name',
      'Last Name',
      'Gender',
      'Date of Birth',
      'Age',
      'Age Range',
      'Education Level',
      'Qualification Year',
      'Email',
      'Phone',
      'Province',
      'District',
      'Cluster',
      'Department',
      'Position',
      'Grade',
      'Experience Years',
      // Soft Skills
      'Soft: Communication',
      'Soft: Problem Solving',
      'Soft: Adaptability',
      'Soft: Time Management',
      'Soft: Networking',
      // Digital Skills
      'Digital: Communication',
      'Digital: Data Management',
      'Digital: AgriTech',
      'Digital: Cybersecurity',
      'Digital: Innovation',
      // Full Responses JSON
      'All Responses (JSON)',
      // Timestamps
      'Created At',
      'Updated At'
    ];

    // Helper to escape CSV fields
    const escapeCsv = (field: any) => {
      if (field === null || field === undefined) return '';
      const stringField = String(field);
      if (stringField.includes(',') || stringField.includes('"') || stringField.includes('\n')) {
        return `"${stringField.replace(/"/g, '""')}"`;
      }
      return stringField;
    };

    // Generate CSV rows
    const csvRows = [headers.join(',')];

    for (const emp of employees) {
      const row = [
        emp.id,
        emp.firstName,
        emp.lastName,
        emp.gender,
        emp.dateOfBirth,
        emp.age,
        emp.ageRange,
        emp.educationLevel,
        emp.qualificationYear,
        emp.email,
        emp.phone,
        emp.province,
        emp.district,
        emp.cluster,
        emp.department,
        emp.position,
        emp.grade,
        emp.experienceYears,
        // Soft Skills
        emp.soft_communication,
        emp.soft_problemSolving,
        emp.soft_adaptability,
        emp.soft_timeManagement,
        emp.soft_networking,
        // Digital Skills
        emp.digital_communication,
        emp.digital_dataManagement,
        emp.digital_agriTech,
        emp.digital_cybersecurity,
        emp.digital_innovation,
        // Responses JSON
        JSON.stringify(emp.responses),
        // Timestamps
        emp.createdAt ? new Date(emp.createdAt).toISOString() : '',
        emp.updatedAt ? new Date(emp.updatedAt).toISOString() : ''
      ].map(escapeCsv).join(',');

      csvRows.push(row);
    }

    const csvContent = csvRows.join('\n');

    // Return response with CSV headers
    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="skills_audit_export_${new Date().toISOString().split('T')[0]}.csv"`,
      },
    });

  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json({ error: 'Failed to export data' }, { status: 500 });
  }
}
