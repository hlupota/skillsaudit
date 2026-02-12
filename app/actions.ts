'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { hashPassword, verifyPassword, createSession, verifySession } from '@/lib/auth'

export async function login(formData: FormData) {
  const username = formData.get('username') as string
  const password = formData.get('password') as string

  if (!username || !password) {
    return { error: "Username and password are required" }
  }

  // Check if any user exists, if not create default admin
  const userCount = await prisma.user.count()
  if (userCount === 0) {
    const hashedPassword = await hashPassword('admin123')
    await prisma.user.create({
      data: {
        username: 'admin',
        password: hashedPassword,
        role: 'ADMIN'
      }
    })
  }

  const user = await prisma.user.findUnique({
    where: { username }
  })

  if (!user || !(await verifyPassword(password, user.password))) {
    return { error: "Invalid username or password" }
  }

  const session = await createSession({ userId: user.id, username: user.username, role: user.role })
  
  const cookieStore = await cookies()
  cookieStore.set('admin_session', session, { 
    httpOnly: true, 
    secure: process.env.NODE_ENV === 'production',
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000)
  })

  redirect('/admin')
}

export async function logout() {
  (await cookies()).delete('admin_session')
  redirect('/login')
}

export async function createUser(prevState: any, formData: FormData) {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('admin_session')?.value
  const session = sessionToken ? await verifySession(sessionToken) : null
  
  if (!session || (session.role as string) !== 'ADMIN') {
    return { error: "Unauthorized" }
  }

  const username = formData.get('username') as string
  const password = formData.get('password') as string
  const role = formData.get('role') as string

  if (!username || !password || !role) {
    return { error: "All fields are required" }
  }

  const existingUser = await prisma.user.findUnique({ where: { username } })
  if (existingUser) {
    return { error: "Username already exists" }
  }

  const hashedPassword = await hashPassword(password)
  await prisma.user.create({
    data: {
      username,
      password: hashedPassword,
      role
    }
  })

  revalidatePath('/admin/users')
  return { success: true }
}

export async function deleteUser(userId: string) {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('admin_session')?.value
  const session = sessionToken ? await verifySession(sessionToken) : null
  
  if (!session || (session.role as string) !== 'ADMIN') {
    return { error: "Unauthorized" }
  }

  // Prevent deleting self
  if (session.userId === userId) {
    return { error: "Cannot delete your own account" }
  }

  await prisma.user.delete({ where: { id: userId } })
  revalidatePath('/admin/users')
  return { success: true }
}

export async function updateUser(userId: string, formData: FormData) {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('admin_session')?.value
  const session = sessionToken ? await verifySession(sessionToken) : null
  
  if (!session || (session.role as string) !== 'ADMIN') {
    return { error: "Unauthorized" }
  }

  const role = formData.get('role') as string
  const password = formData.get('password') as string

  const data: any = {}
  if (role) data.role = role
  if (password) data.password = await hashPassword(password)

  if (Object.keys(data).length === 0) {
      return { success: true } // Nothing to update
  }

  await prisma.user.update({
      where: { id: userId },
      data
  })
  
  revalidatePath('/admin/users')
  return { success: true }
}

export async function deleteEmployee(employeeId: string) {
    const cookieStore = await cookies()
    const sessionToken = cookieStore.get('admin_session')?.value
    const session = sessionToken ? await verifySession(sessionToken) : null
    
    if (!session || !['ADMIN', 'MANAGER'].includes(session.role as string)) {
      return { error: "Unauthorized" }
    }
  
    await prisma.employee.delete({ where: { id: employeeId } })
    revalidatePath('/admin')
    return { success: true }
}

export async function updateEmployee(employeeId: string, formData: FormData) {
    const cookieStore = await cookies()
    const sessionToken = cookieStore.get('admin_session')?.value
    const session = sessionToken ? await verifySession(sessionToken) : null
    
    if (!session || !['ADMIN', 'MANAGER'].includes(session.role as string)) {
      return { error: "Unauthorized" }
    }

    const data: any = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        gender: formData.get('gender'),
        age: parseInt(formData.get('age') as string) || undefined,
        educationLevel: formData.get('educationLevel'),
        position: formData.get('position'),
        department: formData.get('department'),
        cluster: formData.get('cluster'),
        province: formData.get('province'),
    }

    // Remove undefined
    Object.keys(data).forEach(key => data[key] === undefined && delete data[key])

    await prisma.employee.update({
        where: { id: employeeId },
        data
    })
    
    revalidatePath('/admin')
    return { success: true }
}

export async function submitQuestionnaire(formData: FormData) {
  const responsesJson = formData.get('responses') as string;
  let responses: Record<string, any> = {};
  try {
    responses = JSON.parse(responsesJson || '{}');

    // Transform Yes/No to Willing/Not Willing for train_Q2
    if (responses['train_Q2'] === 'Yes') {
      responses['train_Q2'] = 'Willing';
    } else if (responses['train_Q2'] === 'No') {
      responses['train_Q2'] = 'Not Willing';
    }
  } catch (e) {
    console.error("Failed to parse responses", e);
  }

  const rawData = {
    firstName: formData.get('firstName') as string,
    lastName: formData.get('lastName') as string,
    gender: formData.get('gender') as string,
    dateOfBirth: formData.get('dateOfBirth') as string,
    educationLevel: formData.get('educationLevel') as string,
    qualificationYear: formData.get('qualificationYear') as string,
    email: formData.get('email') as string,
    phone: formData.get('phone') as string,
    province: formData.get('province') as string,
    district: formData.get('district') as string,
    cluster: formData.get('cluster') as string,
    department: formData.get('department') as string,
    position: formData.get('position') as string,
    experienceYears: formData.get('experienceYears') as string,
    areaOfSpecialisation: formData.get('areaOfSpecialisation') as string,
  }

  try {
    // Basic validation
    if (!rawData.firstName || !rawData.lastName || !rawData.cluster || !rawData.gender || !rawData.dateOfBirth || !rawData.educationLevel) {
      throw new Error("Missing required fields")
    }

    // Helper to parse int or return undefined
    const parseIntOrNull = (val: any) => {
      if (!val) return null;
      const parsed = parseInt(val as string, 10);
      return isNaN(parsed) ? null : parsed;
    };

    // Calculate age from DOB if possible
    let age: number | undefined = undefined;
    if (rawData.dateOfBirth) {
        const dob = new Date(rawData.dateOfBirth);
        const today = new Date();
        age = today.getFullYear() - dob.getFullYear();
        const m = today.getMonth() - dob.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
            age--;
        }
    }

    // Create Employee record
    const employee = await prisma.employee.create({
      data: {
        firstName: rawData.firstName,
        lastName: rawData.lastName,
        gender: rawData.gender,
        dateOfBirth: rawData.dateOfBirth,
        age: age,
        educationLevel: rawData.educationLevel,
        qualificationYear: rawData.qualificationYear,
        email: rawData.email || null,
        phone: rawData.phone || null,
        province: rawData.province,
        district: rawData.district,
        cluster: rawData.cluster,
        department: rawData.department,
        position: rawData.position,
        experienceYears: rawData.experienceYears,
        
        // Save all responses as JSON
        responses: responses,

        // Soft Skills (Map from responses)
        soft_communication: parseIntOrNull(responses['gen_2A']),
        soft_problemSolving: parseIntOrNull(responses['gen_2B']),
        soft_adaptability: parseIntOrNull(responses['gen_2C']),
        soft_timeManagement: parseIntOrNull(responses['gen_2D']),
        soft_networking: parseIntOrNull(responses['gen_2E']),

        // Digital Skills (Map from responses)
        digital_communication: parseIntOrNull(responses['dig_3A']),
        digital_dataManagement: parseIntOrNull(responses['dig_3B']),
        digital_agriTech: parseIntOrNull(responses['dig_3C']),
        digital_cybersecurity: parseIntOrNull(responses['dig_3D']),
        digital_innovation: parseIntOrNull(responses['dig_3E']),
      }
    })
    
    console.log("Created employee:", employee.id)
  } catch (error) {
    console.error("Failed to submit questionnaire:", error)
    throw new Error("Failed to submit questionnaire. Please try again.")
  }

  redirect('/questionnaire?success=true')
}
