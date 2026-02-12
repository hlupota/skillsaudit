"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { submitQuestionnaire } from "../actions"
import { Separator } from "@/components/ui/separator"
import { User, Briefcase, Award, CheckSquare, Laptop, BookOpen, ClipboardList, Target, Users, Zap, BarChart, Shield, Globe, Leaf, TrendingUp, Settings, Lightbulb, GraduationCap, AlertTriangle, FileText } from "lucide-react"
import { departmentData, clusters } from "@/lib/department-data"
import { locationData } from "@/lib/location-data"
import { 
  extensionTechnicalSkills, 
  researchTechnicalSkills, 
  veterinaryTechnicalSkills, 
  engineeringTechnicalSkills, 
  businessTechnicalSkills, 
  landTechnicalSkills, 
  corporateTechnicalSkills, 
  executiveTechnicalSkills, 
  trainingData, 
  challengesData, 
  generalSkills, 
  digitalSkills, 
  generalSkillLabels, 
  executiveSkillLabels 
} from "@/lib/questionnaire-data"
import { Checkbox } from "@/components/ui/checkbox"

// Data Structures for Questions


function getExecutiveGrade(position: string): string | null {
  if (!position) return null;
  const p = position.toLowerCase();
  
  if (p.includes("permanent secretary")) return "Permanent Secretary";
  if (p.includes("chief director")) return "Chief Director";
  // "Deputy Director" contains "Director", so check it first
  if (p.includes("deputy director")) return "Deputy Director";
  if (p.includes("director")) return "Director";
  
  // New Chief positions
  if (p.includes("chief accountant")) return "Chief Accountant";
  if (p.includes("chief internal auditor")) return "Chief Internal Auditor";
  if (p.includes("chief legal adviser")) return "Chief Legal Adviser";

  return null;
}

function getSpecificQuestions(section: any, grade: string | null) {
  if (!grade || !section.roleSpecific) return [];
  
  let questions: any[] = [];
  
  // Cumulative logic
  const isDirectorLevel = ["Director", "Chief Director", "Permanent Secretary"].includes(grade);
  const isChiefDirectorLevel = ["Chief Director", "Permanent Secretary"].includes(grade);
  const isPermSecLevel = grade === "Permanent Secretary";
  
  if (isDirectorLevel && section.roleSpecific["Director"]) {
      questions = [...questions, ...section.roleSpecific["Director"]];
  }
  
  if (isChiefDirectorLevel && section.roleSpecific["Chief Director"]) {
      questions = [...questions, ...section.roleSpecific["Chief Director"]];
  }
  
  if (isPermSecLevel && section.roleSpecific["Permanent Secretary"]) {
      questions = [...questions, ...section.roleSpecific["Permanent Secretary"]];
  }
  
  return questions;
}

function getSectionStyle(title: string) {
  if (title.includes("SECTION A")) return { icon: BookOpen, color: "text-blue-600", letter: "A" };
  if (title.includes("SECTION B")) return { icon: Briefcase, color: "text-green-600", letter: "B" };
  if (title.includes("SECTION C")) return { icon: Lightbulb, color: "text-yellow-600", letter: "C" };
  if (title.includes("SECTION D")) return { icon: TrendingUp, color: "text-purple-600", letter: "D" };
  if (title.includes("SECTION E")) return { icon: Leaf, color: "text-emerald-600", letter: "E" };
  if (title.includes("SECTION F")) return { icon: BarChart, color: "text-indigo-600", letter: "F" };
  if (title.includes("SECTION G")) return { icon: Shield, color: "text-red-600", letter: "G" };
  if (title.includes("SECTION H")) return { icon: Users, color: "text-orange-600", letter: "H" };
  if (title.includes("SECTION I")) return { icon: Laptop, color: "text-cyan-600", letter: "I" };
  if (title.includes("SECTION K")) return { icon: Target, color: "text-pink-600", letter: "K" };
  if (title.includes("FINAL REFLECTION") || title.includes("SECTION R")) return { icon: FileText, color: "text-gray-600", letter: "R" };
  return { icon: ClipboardList, color: "text-gray-500", letter: "?" };
}

function RatingQuestion({ id, title, text, name, onChange, value, required = false, customLabels, icon: Icon, iconColor }: any) {
  const options = customLabels || generalSkillLabels;

  return (
    <div className="p-4 border rounded-lg bg-white hover:border-primary/50 transition-colors shadow-sm">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            {Icon && <div className={`p-1.5 rounded-full bg-opacity-10 ${iconColor?.replace('text-', 'bg-') || "bg-primary/10"}`}>
              <Icon className={`h-5 w-5 ${iconColor || "text-primary"}`} />
            </div>}
            {title && <div className="font-bold text-lg text-gray-800">{title}</div>}
          </div>
          <div className="text-sm text-gray-600 pl-1">{text}</div>
        </div>
        
        <div className="w-full md:w-[300px] shrink-0">
          <Select 
            value={value ? String(value) : undefined} 
            onValueChange={(val) => onChange({ target: { name: name || id, value: val } })}
            required={required}
          >
            <SelectTrigger className="w-full h-10 bg-slate-50 border-slate-200">
              <SelectValue placeholder="Select level..." />
            </SelectTrigger>
            <SelectContent>
              {options.map(({ val, label }: any) => (
                <SelectItem key={val} value={String(val)} className="py-2">
                  <span className="font-bold text-primary mr-2">{val}.</span> {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}

function TextQuestion({ id, title, text, onChange, value, icon: Icon, iconColor, name }: any) {
  return (
    <div className="space-y-3 p-4 border rounded-lg bg-white hover:border-primary/50 transition-colors shadow-sm">
      <div className="flex items-center gap-2">
        {Icon && <div className={`p-1.5 rounded-full bg-opacity-10 ${iconColor?.replace('text-', 'bg-') || "bg-primary/10"}`}>
          <Icon className={`h-5 w-5 ${iconColor || "text-primary"}`} />
        </div>}
        {title && <div className="font-bold text-lg text-gray-800">{title}</div>}
      </div>
      <div className="text-sm text-gray-600 mb-2 pl-1">{text}</div>
      <textarea 
        name={name || id}
        className="w-full p-3 border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent min-h-[100px]"
        placeholder="Type your answer here..."
        value={value || ""}
        onChange={onChange}
      />
    </div>
  )
}

function MultiSelectQuestion({ id, title, text, options, onChange, value, icon: Icon, iconColor }: any) {
  const selected = value ? value.split(',').filter(Boolean) : [];
  
  const otherOption = options.find((opt: string) => opt.toLowerCase().includes("other"));
  const isOtherSelected = otherOption && (selected.includes(otherOption) || selected.some((s: string) => s.startsWith("Other:")));
  const otherValue = selected.find((s: string) => s.startsWith("Other:"))?.replace("Other: ", "").trim() || "";

  const handleToggle = (option: string, checked: boolean) => {
    let newSelected;
    if (checked) {
      newSelected = [...selected, option];
    } else {
      if (option === otherOption) {
         newSelected = selected.filter((s: string) => s !== option && !s.startsWith("Other:"));
      } else {
         newSelected = selected.filter((s: string) => s !== option);
      }
    }
    onChange(newSelected.join(','));
  };

  const handleOtherTextChange = (text: string) => {
      const withoutOtherText = selected.filter((s: string) => !s.startsWith("Other:"));
      if (text) {
          if (otherOption && !withoutOtherText.includes(otherOption)) {
              withoutOtherText.push(otherOption);
          }
          onChange([...withoutOtherText, `Other: ${text}`].join(','));
      } else {
          onChange(withoutOtherText.join(','));
      }
  };

  return (
    <div className="space-y-3 p-4 border rounded-lg bg-white hover:border-primary/50 transition-colors shadow-sm">
      <div className="flex items-center gap-2">
        {Icon && <div className={`p-1.5 rounded-full bg-opacity-10 ${iconColor?.replace('text-', 'bg-') || "bg-primary/10"}`}>
          <Icon className={`h-5 w-5 ${iconColor || "text-primary"}`} />
        </div>}
        {title && <div className="font-bold text-lg text-gray-800">{title}</div>}
      </div>
      <div className="text-sm text-gray-600 mb-2 pl-1">{text}</div>
      <div className="space-y-2">
        {options.map((opt: string) => (
          <div key={opt} className="flex flex-col space-y-2">
            <div className="flex items-center space-x-2">
                <Checkbox 
                id={`${id}-${opt}`} 
                checked={selected.includes(opt) || (opt === otherOption && isOtherSelected)}
                onCheckedChange={(checked) => handleToggle(opt, checked as boolean)}
                />
                <label 
                htmlFor={`${id}-${opt}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                {opt}
                </label>
            </div>
            {opt === otherOption && isOtherSelected && (
                <div className="ml-6 w-full max-w-md">
                    <Input 
                        placeholder="Please specify..." 
                        value={otherValue}
                        onChange={(e) => handleOtherTextChange(e.target.value)}
                        className="bg-slate-50"
                    />
                </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function SelectQuestion({ id, title, text, options, onChange, value, icon: Icon, iconColor }: any) {
  return (
    <div className="space-y-3 p-4 border rounded-lg bg-white hover:border-primary/50 transition-colors shadow-sm">
      <div className="flex items-center gap-2">
        {Icon && <div className={`p-1.5 rounded-full bg-opacity-10 ${iconColor?.replace('text-', 'bg-') || "bg-primary/10"}`}>
          <Icon className={`h-5 w-5 ${iconColor || "text-primary"}`} />
        </div>}
        {title && <div className="font-bold text-lg text-gray-800">{title}</div>}
      </div>
      <div className="text-sm text-gray-600 mb-2 pl-1">{text}</div>
      <Select 
        value={value || ""} 
        onValueChange={onChange}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select an option" />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt: string) => (
            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function RatingScale() {
  return (
    <Card className="bg-blue-50 border-blue-200 mb-8">
      <CardHeader>
        <CardTitle className="text-lg text-blue-800">Rating Scale Guide</CardTitle>
        <CardDescription className="text-blue-600">
          Rate your proficiency in the following skills using the scale of 1 to 5.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-sm space-y-2 text-blue-900">
        <p><span className="font-bold">1. Do not have these skills:</span> This skill is completely new to me.</p>
        <p><span className="font-bold">2. Somewhat familiar:</span> I have slight knowledge relating to elements of this skill.</p>
        <p><span className="font-bold">3. Basic level:</span> My skills correspond to the skills needed.</p>
        <p><span className="font-bold">4. Intermediate level:</span> My skills need to be further developed to cope with some of the tasks and duties of my job/business.</p>
        <p><span className="font-bold">5. Advanced level:</span> I have the skills to carry out more complex tasks and duties.</p>
      </CardContent>
    </Card>
  )
}

export default function Questionnaire() {
  const [selectedDepartment, setSelectedDepartment] = useState("")
  const [selectedPosition, setSelectedPosition] = useState("")
  const [selectedProvince, setSelectedProvince] = useState("")
  // Default to empty to ensure fresh start
  const [selectedCluster, setSelectedCluster] = useState("")
  const [step, setStep] = useState(1)
  
  // State for technical skills JSON object
  const [technicalSkills, setTechnicalSkills] = useState<Record<string, string>>({})

  // Determine active steps based on cluster
  const getSteps = () => {
    const execGrade = getExecutiveGrade(selectedPosition);
    if (execGrade) {
      // Executive flow: Step 1 -> Step 2 (A-B) -> Step 3 (C-D) -> Step 4 (E) -> Step 5 (F) -> Step 40 (G) -> Step 41 (H) -> Step 42 (I) -> Step 43 (K-R) -> Step 50 (Training) -> Step 51 (Challenges)
      return [1, 2, 3, 4, 5, 40, 41, 42, 43, 50, 51];
    }

    if (selectedCluster === "Research, Innovation & Education") {
      return [1, 2, 3, 8, 9, 10, 11, 12, 50, 51];
    } else if (selectedCluster === "Extension & Advisory Services") {
      return [1, 2, 3, 4, 5, 6, 7, 50, 51];
    } else if (selectedCluster === "Veterinary & Animal Health Services") {
      return [1, 2, 3, 13, 14, 15, 16, 17, 50, 51];
    } else if (selectedCluster === "Engineering, Infrastructure & Technical Services") {
      return [1, 2, 3, 18, 19, 20, 21, 22, 50, 51];
    } else if (selectedCluster === "Business Development, Markets & Value Chains") {
      return [1, 2, 3, 23, 24, 25, 26, 27, 50, 51];
    } else if (selectedCluster === "Land Administration, Planning & Mapping") {
      return [1, 2, 3, 28, 29, 30, 31, 50, 51];
    } else if (selectedCluster === "Corporate, Governance & Support Services") {
      return [1, 2, 3, 32, 33, 34, 35, 50, 51];
    } else {
      // Default fallback
      return [1, 2, 3, 4, 50, 51]; 
    }
  };

  const activeSteps = getSteps();
  const totalSteps = Math.max(...activeSteps);

  const nextStep = () => {
    // Ensure cluster is selected before proceeding from Step 1
    if (step === 1 && !selectedCluster) {
      alert("Please select a Cluster to proceed.");
      return;
    }

    const currentIndex = activeSteps.indexOf(step);
    if (currentIndex !== -1 && currentIndex < activeSteps.length - 1) {
      setStep(activeSteps[currentIndex + 1]);
      window.scrollTo(0, 0);
    }
  }

  const prevStep = () => {
    const currentIndex = activeSteps.indexOf(step);
    if (currentIndex > 0) {
      setStep(activeSteps[currentIndex - 1]);
      window.scrollTo(0, 0);
    }
  }

  const handleTechSkillChange = (id: string, value: string) => {
    setTechnicalSkills(prev => ({
      ...prev,
      [id]: value
    }))
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-primary font-serif tracking-tight">Agricultural Skills Audit</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your input is vital for shaping the future of Zimbabwe's agricultural sector. 
            Please complete this assessment accurately.
          </p>
        </div>

        <div className="flex justify-start sm:justify-center items-center space-x-2 mb-8 overflow-x-auto pb-4 px-2 w-full no-scrollbar">
          {activeSteps.map((s, index) => {
             const isCompleted = activeSteps.indexOf(step) > index;
             const isCurrent = step === s;
             
             return (
            <div key={s} className="flex items-center flex-shrink-0">
              <button 
                onClick={() => {
                  setStep(s);
                  window.scrollTo(0, 0);
                }}
                className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 font-bold transition-colors text-sm sm:text-base cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
                isCurrent
                  ? "border-primary bg-primary text-white" 
                  : isCompleted 
                    ? "border-primary bg-primary text-white" 
                    : "border-gray-300 text-gray-400 bg-white hover:border-primary hover:text-primary"
              }`}>
                {isCompleted ? <CheckSquare className="h-4 w-4 sm:h-5 sm:w-5" /> : index + 1}
              </button>
              {index < activeSteps.length - 1 && (
                <div className={`w-6 sm:w-12 h-1 mx-1 sm:mx-2 rounded ${
                  isCompleted
                    ? "bg-primary" 
                    : "bg-gray-200"
                }`} />
              )}
            </div>
          )})}
        </div>

        <form action={submitQuestionnaire} className="space-y-8">
          <input type="hidden" name="responses" value={JSON.stringify(technicalSkills)} />
          
          {/* STEP 1: Personal & Employment Information */}
          <div id="step-1" className={step === 1 ? "block space-y-8" : "hidden"}>
            {/* Consent Section */}
            <Card className="border-t-4 border-t-green-600 shadow-lg bg-green-50/50">
              <CardHeader>
                 <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-green-600 rounded-full">
                    <CheckSquare className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-green-800">CONSENT</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-start space-x-3 p-4 bg-white rounded-lg border border-green-200">
                  <Checkbox id="consent" name="consent" required className="mt-1" />
                  <div className="grid gap-1.5 leading-none">
                    <label
                      htmlFor="consent"
                      className="text-sm font-medium leading-relaxed text-gray-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-justify"
                    >
                      I confirm that I am voluntarily participating in the Agricultural Skills Audit and consent to the collection, secure processing, and use of my personal and professional information for skills mapping, workforce planning, and agricultural sector development. I understand that my information may be shared only with authorised Government institutions strictly for skills development purposes and not for commercial use. I acknowledge my right to request access to, correction, or deletion of my data in accordance with applicable data protection laws, and I confirm that the information provided is accurate and truthful.
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="border-l-4 border-l-primary pl-6 py-2 space-y-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Section 1: Personal & Employment Details</h2>
              
              {/* Section 1: Demographics */}
              <Card className="border-t-4 border-t-primary shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-full">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Personal Information</CardTitle>
              </div>
              <CardDescription>
                Please provide your personal details and location.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" name="firstName" placeholder="e.g. Tendai" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" name="lastName" placeholder="e.g. Moyo" required />
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select name="gender" required>
                    <SelectTrigger id="gender">
                      <SelectValue placeholder="Select Gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input id="dateOfBirth" name="dateOfBirth" type="date" required />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="educationLevel">Highest Educational Qualifications</Label>
                  <Select name="educationLevel" required>
                    <SelectTrigger id="educationLevel">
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

                <div className="space-y-2">
                  <Label htmlFor="qualificationYear">Year Completed</Label>
                  <Input id="qualificationYear" name="qualificationYear" type="number" min="1950" max={new Date().getFullYear()} placeholder="e.g. 2015" />
                </div>
                
                {selectedCluster === "Corporate, Governance & Support Services" && (
                  <div className="space-y-2">
                    <Label htmlFor="areaOfSpecialisation">Area of Specialisation</Label>
                    <Input id="areaOfSpecialisation" name="areaOfSpecialisation" placeholder="e.g. Financial Accounting" />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" name="email" type="email" placeholder="name@domain.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="e.g. +263 77 123 4567" required />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Employment Details */}
          <Card className="border-t-4 border-t-secondary shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-secondary rounded-full">
                  <Briefcase className="h-6 w-6 text-secondary-foreground" />
                </div>
                <CardTitle className="text-2xl">Employment Details</CardTitle>
              </div>
              <CardDescription>
                Tell us about your role within the Ministry.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="cluster">Cluster</Label>
                <Select 
                  name="cluster" 
                  required
                  value={selectedCluster}
                  onValueChange={(value) => {
                    setSelectedCluster(value);
                    setSelectedDepartment("");
                    setSelectedPosition("");
                  }}
                >
                  <SelectTrigger id="cluster">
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

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select 
                    name="department" 
                    required 
                    value={selectedDepartment}
                    onValueChange={(value) => setSelectedDepartment(value)}
                  >
                    <SelectTrigger id="department">
                      <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedCluster && clusters[selectedCluster] ? (
                        clusters[selectedCluster].map((dept) => (
                          <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                        ))
                      ) : (
                        Object.keys(departmentData).map((dept) => (
                          <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="position">Position</Label>
                  <Select 
                    name="position" 
                    required 
                    disabled={!selectedDepartment}
                    value={selectedPosition}
                    onValueChange={(value) => setSelectedPosition(value)}
                  >
                    <SelectTrigger id="position">
                      <SelectValue placeholder="Select Position" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedDepartment && departmentData[selectedDepartment]?.map((pos) => (
                        <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="experienceYears">Years of experience on the post</Label>
                <Select name="experienceYears" required>
                  <SelectTrigger id="experienceYears">
                    <SelectValue placeholder="Select Experience Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Less than 1 year">Less than 1 year</SelectItem>
                    <SelectItem value="1-5 years">1-5 years</SelectItem>
                    <SelectItem value="6-10 years">6-10 years</SelectItem>
                    <SelectItem value="11-20 years">11-20 years</SelectItem>
                    <SelectItem value="More than 20 years">More than 20 years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {selectedCluster === "Corporate, Governance & Support Services" && (
                <div className="space-y-2">
                  <Label htmlFor="areaOfSpecialisation">Area of Specialisation</Label>
                  <Input id="areaOfSpecialisation" name="areaOfSpecialisation" placeholder="e.g. Financial Accounting" />
                </div>
              )}

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="province">Province</Label>
                  <Select 
                    name="province" 
                    required 
                    value={selectedProvince}
                    onValueChange={(value) => setSelectedProvince(value)}
                  >
                    <SelectTrigger id="province">
                      <SelectValue placeholder="Select Province" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(locationData).map((prov) => (
                        <SelectItem key={prov} value={prov}>{prov}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="district">District</Label>
                  <Select name="district" required disabled={!selectedProvince}>
                    <SelectTrigger id="district">
                      <SelectValue placeholder="Select District" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedProvince && locationData[selectedProvince]?.map((dist) => (
                        <SelectItem key={dist} value={dist}>{dist}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
          </div>
          
          <div className="flex justify-end pt-4">
            <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">
              Next Step
            </Button>
          </div>
          </div>

          {/* STEP 2: General Skills OR Executive Audit */}
          <div id="step-2" className={step === 2 ? "block space-y-8" : "hidden"}>
            {getExecutiveGrade(selectedPosition) ? (
              <>
                 <Card className="border-t-4 border-t-red-600 shadow-lg">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-red-600 rounded-full">
                          <Award className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle className="text-2xl">Executive Leadership Skills Audit</CardTitle>
                      </div>
                      <CardDescription>
                        Role: {getExecutiveGrade(selectedPosition)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      {/* Iterate over sections A & B */}
                      {['sectionA', 'sectionB'].map((secKey) => {
                         const section = (executiveTechnicalSkills as any)[secKey];
                         const grade = getExecutiveGrade(selectedPosition);
                         const specificQuestions = getSpecificQuestions(section, grade);
                         const { icon: SectionIcon, color: sectionColor, letter } = getSectionStyle(section.title);
                         
                         return (
                            <div key={secKey} className="space-y-6">
                              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                <div className={`p-1.5 rounded-lg ${sectionColor.replace('text-', 'bg-').replace('600', '100')}`}>
                                  <SectionIcon className={`h-6 w-6 ${sectionColor}`} />
                                </div>
                                {section.title}
                              </h3>
                              {/* Common Questions */}
                              {section.questions.map((q: any, idx: number) => {
                                   const questionNumber = `${letter}${idx + 1}`;
                                   if (section.type === "text" || q.type === "text") {
                                     return (
                                       <TextQuestion 
                                         key={q.id}
                                         {...q}
                                         title={questionNumber}
                                         icon={SectionIcon}
                                         iconColor={sectionColor}
                                         value={technicalSkills[q.id]}
                                         onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                       />
                                     )
                                   }
                                   return (
                                     <RatingQuestion 
                                       key={q.id} 
                                       {...q} 
                                       title={questionNumber}
                                       icon={SectionIcon}
                                       iconColor={sectionColor}
                                       value={technicalSkills[q.id]}
                                       onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                       customLabels={executiveSkillLabels}
                                     />
                                   )
                              })}
                              
                              {/* Role Specific Questions */}
                              {specificQuestions && specificQuestions.length > 0 && (
                                <div className="pl-4 border-l-4 border-red-200 mt-4 space-y-4">
                                    <h4 className="font-semibold text-red-800">Role Specific: {grade}</h4>
                                    {specificQuestions.map((q: any, idx: number) => {
                                        const questionNumber = `${letter}${section.questions.length + idx + 1}`;
                                        return (
                                            <RatingQuestion 
                                              key={q.id} 
                                              {...q} 
                                              title={questionNumber}
                                              icon={SectionIcon}
                                              iconColor={sectionColor}
                                              value={technicalSkills[q.id]}
                                              onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                              customLabels={executiveSkillLabels}
                                            />
                                        )
                                    })}
                                </div>
                              )}
                              <Separator />
                            </div>
                         );
                      })}
                    </CardContent>
                </Card>
                <div className="flex justify-between pt-4">
                  <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
                  <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
                </div>
              </>
            ) : (
              <>
                <RatingScale />
                <Card className="border-t-4 border-t-blue-500 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-500 rounded-full">
                        <CheckSquare className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-2xl">{generalSkills.title}</CardTitle>
                    </div>
                    <CardDescription>
                      Please rate your skills in each area using the provided scale.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div className="space-y-6">
                      {generalSkills.questions.map((q) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                          customLabels={generalSkillLabels}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-between pt-4">
                  <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">
                    Back
                  </Button>
                  <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">
                    Next Step
                  </Button>
                </div>
              </>
            )}
          </div>

          {/* STEP 3: Digital Skills OR Executive Audit (Part 2) */}
          <div id="step-3" className={step === 3 ? "block space-y-8" : "hidden"}>
            {getExecutiveGrade(selectedPosition) ? (
              <>
                 <Card className="border-t-4 border-t-red-600 shadow-lg">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-red-600 rounded-full">
                          <Award className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle className="text-2xl">Executive Leadership Skills Audit (Part 2)</CardTitle>
                      </div>
                      <CardDescription>
                        Role: {getExecutiveGrade(selectedPosition)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      {['sectionC', 'sectionD'].map((secKey) => {
                         const section = (executiveTechnicalSkills as any)[secKey];
                         const grade = getExecutiveGrade(selectedPosition);
                         const specificQuestions = getSpecificQuestions(section, grade);
                         const { icon: SectionIcon, color: sectionColor, letter } = getSectionStyle(section.title);
                         
                         return (
                            <div key={secKey} className="space-y-6">
                              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                <div className={`p-1.5 rounded-lg ${sectionColor.replace('text-', 'bg-').replace('600', '100')}`}>
                                  <SectionIcon className={`h-6 w-6 ${sectionColor}`} />
                                </div>
                                {section.title}
                              </h3>
                              {section.questions.map((q: any, idx: number) => {
                                   const questionNumber = `${letter}${idx + 1}`;
                                   if (section.type === "text" || q.type === "text") {
                                     return (
                                       <TextQuestion 
                                         key={q.id}
                                         {...q}
                                         title={questionNumber}
                                         icon={SectionIcon}
                                         iconColor={sectionColor}
                                         value={technicalSkills[q.id]}
                                         onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                       />
                                     )
                                   }
                                   return (
                                     <RatingQuestion 
                                       key={q.id} 
                                       {...q} 
                                       title={questionNumber}
                                       icon={SectionIcon}
                                       iconColor={sectionColor}
                                       value={technicalSkills[q.id]}
                                       onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                       customLabels={executiveSkillLabels}
                                     />
                                   )
                              })}
                              {specificQuestions && specificQuestions.length > 0 && (
                                <div className="pl-4 border-l-4 border-red-200 mt-4 space-y-4">
                                    <h4 className="font-semibold text-red-800">Role Specific: {grade}</h4>
                                    {specificQuestions.map((q: any, idx: number) => {
                                        const questionNumber = `${letter}${section.questions.length + idx + 1}`;
                                        return (
                                            <RatingQuestion 
                                              key={q.id} 
                                              {...q} 
                                              title={questionNumber}
                                              icon={SectionIcon}
                                              iconColor={sectionColor}
                                              value={technicalSkills[q.id]}
                                              onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                              customLabels={executiveSkillLabels}
                                            />
                                        )
                                    })}
                                </div>
                              )}
                              <Separator />
                            </div>
                         );
                      })}
                    </CardContent>
                </Card>
                <div className="flex justify-between pt-4">
                  <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
                  <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
                </div>
              </>
            ) : (
              <>
                <Card className="border-t-4 border-t-indigo-500 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-indigo-500 rounded-full">
                        <CheckSquare className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-2xl">{digitalSkills.title}</CardTitle>
                    </div>
                    <CardDescription>
                      Please rate your digital capabilities using the provided scale.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div className="space-y-6">
                      {digitalSkills.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                          customLabels={generalSkillLabels}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-between pt-4">
                  <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">
                    Back
                  </Button>
                  <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">
                    Next Step
                  </Button>
                </div>
              </>
            )}
          </div>

          {/* STEP 4: Technical Skills (Section 4) */}
          <div id="step-4" className={step === 4 ? "block space-y-8" : "hidden"}>
            {getExecutiveGrade(selectedPosition) ? (
              <>
                 <Card className="border-t-4 border-t-red-600 shadow-lg">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-red-600 rounded-full">
                          <Award className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle className="text-2xl">Executive Leadership Skills Audit (Part 3)</CardTitle>
                      </div>
                      <CardDescription>
                        Role: {getExecutiveGrade(selectedPosition)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      {['sectionE'].map((secKey) => {
                         const section = (executiveTechnicalSkills as any)[secKey];
                         if (!section) return null;
                         const grade = getExecutiveGrade(selectedPosition);
                         const specificQuestions = getSpecificQuestions(section, grade);
                         const { icon: SectionIcon, color: sectionColor, letter } = getSectionStyle(section.title);
                         
                         return (
                            <div key={secKey} className="space-y-6">
                              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                <div className={`p-1.5 rounded-lg ${sectionColor.replace('text-', 'bg-').replace('600', '100')}`}>
                                  <SectionIcon className={`h-6 w-6 ${sectionColor}`} />
                                </div>
                                {section.title}
                              </h3>
                              {section.questions.map((q: any, idx: number) => {
                                   const questionNumber = `${letter}${idx + 1}`;
                                   if (section.type === "text" || q.type === "text") {
                                     return (
                                       <TextQuestion 
                                         key={q.id}
                                         {...q}
                                         title={questionNumber}
                                         icon={SectionIcon}
                                         iconColor={sectionColor}
                                         value={technicalSkills[q.id]}
                                         onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                       />
                                     )
                                   }
                                   return (
                                     <RatingQuestion 
                                       key={q.id} 
                                       {...q} 
                                       title={questionNumber}
                                       icon={SectionIcon}
                                       iconColor={sectionColor}
                                       value={technicalSkills[q.id]}
                                       onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                       customLabels={executiveSkillLabels}
                                     />
                                   )
                              })}
                              {specificQuestions && specificQuestions.length > 0 && (
                                <div className="pl-4 border-l-4 border-red-200 mt-4 space-y-4">
                                    <h4 className="font-semibold text-red-800">Role Specific: {grade}</h4>
                                    {specificQuestions.map((q: any, idx: number) => {
                                        const questionNumber = `${letter}${section.questions.length + idx + 1}`;
                                        return (
                                            <RatingQuestion 
                                              key={q.id} 
                                              {...q} 
                                              title={questionNumber}
                                              icon={SectionIcon}
                                              iconColor={sectionColor}
                                              value={technicalSkills[q.id]}
                                              onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                              customLabels={executiveSkillLabels}
                                            />
                                        )
                                    })}
                                </div>
                              )}
                              <Separator />
                            </div>
                         );
                      })}
                    </CardContent>
                </Card>
                <div className="flex justify-between pt-4">
                  <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
                  <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
                </div>
              </>
            ) : (
              <>
            
            {/* SECTION 4: TECHNICAL SKILLS */}
            {selectedCluster === "Extension & Advisory Services" && (
              <Card className="border-t-4 border-t-orange-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-orange-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 1)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 1: Extension & Advisory Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  
                  {/* Extension Technical Skills Subsections A & B */}
                  {[
                    extensionTechnicalSkills.sectionA,
                    extensionTechnicalSkills.sectionB
                  ].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}

                </CardContent>
              </Card>
            )}

            {selectedCluster === "Research, Innovation & Education" && (
              <Card className="border-t-4 border-t-purple-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-purple-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 1)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 2: Research, Innovation & Education
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  
                  {/* Research Technical Skills Subsections A & B */}
                  {[
                    researchTechnicalSkills.sectionA,
                    researchTechnicalSkills.sectionB
                  ].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}

                </CardContent>
              </Card>
            )}

            {selectedCluster !== "Extension & Advisory Services" && selectedCluster !== "Research, Innovation & Education" && (
              null
            )}



            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">
                Back
              </Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">
                Next Step
              </Button>
            </div>
          </>
        )}
          </div>

          {/* STEP 5: Technical Skills (Part 2: C-D) */}
          <div id="step-5" className={step === 5 ? "block space-y-8" : "hidden"}>
             {getExecutiveGrade(selectedPosition) ? (
               <>
                 <Card className="border-t-4 border-t-red-600 shadow-lg">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-red-600 rounded-full">
                          <Award className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle className="text-2xl">Executive Leadership Skills Audit (Part 4)</CardTitle>
                      </div>
                      <CardDescription>
                        Role: {getExecutiveGrade(selectedPosition)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      {['sectionF'].map((secKey) => {
                         const section = (executiveTechnicalSkills as any)[secKey];
                         if (!section) return null;
                         const grade = getExecutiveGrade(selectedPosition);
                         const specificQuestions = getSpecificQuestions(section, grade);
                         const { icon: SectionIcon, color: sectionColor, letter } = getSectionStyle(section.title);
                         
                         return (
                            <div key={secKey} className="space-y-6">
                              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                <div className={`p-1.5 rounded-lg ${sectionColor.replace('text-', 'bg-').replace('600', '100')}`}>
                                  <SectionIcon className={`h-6 w-6 ${sectionColor}`} />
                                </div>
                                {section.title}
                              </h3>
                              {section.questions.map((q: any, idx: number) => {
                                   const questionNumber = `${letter}${idx + 1}`;
                                   return (
                                     <RatingQuestion 
                                       key={q.id} 
                                       {...q} 
                                       title={questionNumber}
                                       icon={SectionIcon}
                                       iconColor={sectionColor}
                                       value={technicalSkills[q.id]}
                                       onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                       customLabels={executiveSkillLabels}
                                     />
                                   )
                              })}
                              {specificQuestions && specificQuestions.length > 0 && (
                                <div className="pl-4 border-l-4 border-red-200 mt-4 space-y-4">
                                    <h4 className="font-semibold text-red-800">Role Specific: {grade}</h4>
                                    {specificQuestions.map((q: any, idx: number) => {
                                        const questionNumber = `${letter}${section.questions.length + idx + 1}`;
                                        return (
                                            <RatingQuestion 
                                              key={q.id} 
                                              {...q} 
                                              title={questionNumber}
                                              icon={SectionIcon}
                                              iconColor={sectionColor}
                                              value={technicalSkills[q.id]}
                                              onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                              customLabels={executiveSkillLabels}
                                            />
                                        )
                                    })}
                                </div>
                              )}
                              <Separator />
                            </div>
                         );
                      })}
                    </CardContent>
                </Card>
                <div className="flex justify-between pt-4">
                  <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
                  <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
                </div>
               </>
             ) : (
               <>
             {selectedCluster === "Extension & Advisory Services" && (
              <Card className="border-t-4 border-t-orange-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-orange-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 2)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 1: Extension & Advisory Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  
                  {/* Extension Technical Skills Subsections C & D */}
                  {[
                    extensionTechnicalSkills.sectionC,
                    extensionTechnicalSkills.sectionD
                  ].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}

                </CardContent>
              </Card>
             )}
             
             <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">
                Back
              </Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">
                Next Step
              </Button>
            </div>
           </>
         )}
          </div>

          {/* STEP 6: Technical Skills (Part 5: K-R) */}
          <div id="step-6" className={step === 6 ? "block space-y-8" : "hidden"}>
             {getExecutiveGrade(selectedPosition) && (
               <>
                 <Card className="border-t-4 border-t-red-600 shadow-lg">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-red-600 rounded-full">
                          <Award className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle className="text-2xl">Executive Leadership Skills Audit (Part 5)</CardTitle>
                      </div>
                      <CardDescription>
                        Role: {getExecutiveGrade(selectedPosition)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      {['sectionK', 'sectionR'].map((secKey) => {
                         const section = (executiveTechnicalSkills as any)[secKey];
                         if (!section) return null;
                         const { icon: SectionIcon, color: sectionColor, letter } = getSectionStyle(section.title);
                         
                         return (
                            <div key={secKey} className="space-y-6">
                              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                <div className={`p-1.5 rounded-lg ${sectionColor.replace('text-', 'bg-').replace('600', '100')}`}>
                                  <SectionIcon className={`h-6 w-6 ${sectionColor}`} />
                                </div>
                                {section.title}
                              </h3>
                              {section.questions.map((q: any, idx: number) => {
                                   const questionNumber = `${letter}${idx + 1}`;
                                   return (
                                     <TextQuestion 
                                       key={q.id} 
                                       {...q} 
                                       title={questionNumber}
                                       icon={SectionIcon}
                                       iconColor={sectionColor}
                                       value={technicalSkills[q.id]}
                                       onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                     />
                                   )
                              })}
                              {secKey === 'sectionK' && <Separator />}
                            </div>
                         );
                      })}
                    </CardContent>
                </Card>
                <div className="flex justify-between pt-4">
                  <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
                  <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
                </div>
               </>
             )}

             {!getExecutiveGrade(selectedPosition) && (
               <>
             {selectedCluster === "Extension & Advisory Services" && (
              <Card className="border-t-4 border-t-orange-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-orange-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 3)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 1: Extension & Advisory Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  
                  {/* Extension Technical Skills Subsections E & F */}
                  {[
                    extensionTechnicalSkills.sectionE,
                    extensionTechnicalSkills.sectionF
                  ].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}

                </CardContent>
              </Card>
             )}

             {selectedCluster === "Research, Innovation & Education" && (
              <Card className="border-t-4 border-t-purple-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-purple-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 3)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 2: Research, Innovation & Education
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  
                  {/* Research Technical Skills Subsections E & F */}
                  {[
                    researchTechnicalSkills.sectionE,
                    researchTechnicalSkills.sectionF
                  ].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}

                </CardContent>
              </Card>
             )}
             
             <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">
                Back
              </Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">
                Next Step
              </Button>
            </div>
           </>
          )}
          </div>

          {/* STEP 7: Technical Skills (Part 4: G, H, R) */}
          <div id="step-7" className={step === 7 ? "block space-y-8" : "hidden"}>
             {selectedCluster === "Extension & Advisory Services" && (
              <Card className="border-t-4 border-t-orange-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-orange-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 4)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 1: Extension & Advisory Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  
                  {/* Extension Technical Skills Subsection G */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{extensionTechnicalSkills.sectionG.title}</h3>
                    {extensionTechnicalSkills.sectionG.questions.map((q, qIdx) => {
                      const { letter } = getSectionStyle(extensionTechnicalSkills.sectionG.title);
                      return (
                      <RatingQuestion 
                        key={q.id} 
                        {...q} 
                        title={`${letter}${qIdx + 1}`}
                        value={technicalSkills[q.id]}
                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                      />
                    )})}
                    <Separator />
                  </div>

                  {/* Extension Technical Skills Subsections H & R (Text) */}
                  {[
                    extensionTechnicalSkills.sectionH,
                    extensionTechnicalSkills.sectionR
                  ].map((section, idx) => (
                    <div key={`text-${idx}`} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q) => (
                        <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      {idx === 0 && <Separator />}
                    </div>
                  ))}

                </CardContent>
              </Card>
             )}



             {selectedCluster !== "Extension & Advisory Services" && selectedCluster !== "Research, Innovation & Education" && (
               null
             )}
             
             <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">
                Back
              </Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">
                Next Step
              </Button>
            </div>
          </div>

          {/* STEP 8: Technical Skills (Cluster 2: Part 1 - A & B) */}
          <div id="step-8" className={step === 8 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-purple-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-purple-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 1)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 2: Research, Innovation & Education
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[researchTechnicalSkills.sectionA, researchTechnicalSkills.sectionB].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 9: Technical Skills (Cluster 2: Part 2 - C & D) */}
          <div id="step-9" className={step === 9 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-purple-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-purple-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 2)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 2: Research, Innovation & Education
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[researchTechnicalSkills.sectionC, researchTechnicalSkills.sectionD].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 10: Technical Skills (Cluster 2: Part 3 - E & F) */}
          <div id="step-10" className={step === 10 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-purple-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-purple-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 3)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 2: Research, Innovation & Education
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[researchTechnicalSkills.sectionE, researchTechnicalSkills.sectionF].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 11: Technical Skills (Cluster 2: Part 4 - G & H) */}
          <div id="step-11" className={step === 11 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-purple-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-purple-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 4)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 2: Research, Innovation & Education
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section G: Rating */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{researchTechnicalSkills.sectionG.title}</h3>
                    {researchTechnicalSkills.sectionG.questions.map((q, qIdx) => {
                      const { letter } = getSectionStyle(researchTechnicalSkills.sectionG.title);
                      return (
                      <RatingQuestion 
                        key={q.id} 
                        {...q} 
                        title={`${letter}${qIdx + 1}`}
                        value={technicalSkills[q.id]}
                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                      />
                    )})}
                    <Separator />
                  </div>
                  
                  {/* Section H: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{researchTechnicalSkills.sectionH.title}</h3>
                    {researchTechnicalSkills.sectionH.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                    <Separator />
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 12: Technical Skills (Cluster 2: Part 5 - R) */}
          <div id="step-12" className={step === 12 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-purple-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-purple-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 5)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 2: Research, Innovation & Education
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section R: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{researchTechnicalSkills.sectionR.title}</h3>
                    {researchTechnicalSkills.sectionR.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 13: Technical Skills (Cluster 3: Part 1 - A & B) */}
          <div id="step-13" className={step === 13 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-teal-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-teal-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 1)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 3: Veterinary & Animal Health Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[veterinaryTechnicalSkills.sectionA, veterinaryTechnicalSkills.sectionB].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 14: Technical Skills (Cluster 3: Part 2 - C & D) */}
          <div id="step-14" className={step === 14 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-teal-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-teal-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 2)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 3: Veterinary & Animal Health Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[veterinaryTechnicalSkills.sectionC, veterinaryTechnicalSkills.sectionD].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 15: Technical Skills (Cluster 3: Part 3 - E & F) */}
          <div id="step-15" className={step === 15 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-teal-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-teal-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 3)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 3: Veterinary & Animal Health Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[veterinaryTechnicalSkills.sectionE, veterinaryTechnicalSkills.sectionF].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 16: Technical Skills (Cluster 3: Part 4 - G & H) */}
          <div id="step-16" className={step === 16 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-teal-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-teal-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 4)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 3: Veterinary & Animal Health Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section G: Rating */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{veterinaryTechnicalSkills.sectionG.title}</h3>
                    {veterinaryTechnicalSkills.sectionG.questions.map((q, qIdx) => {
                      const { letter } = getSectionStyle(veterinaryTechnicalSkills.sectionG.title);
                      return (
                      <RatingQuestion 
                        key={q.id} 
                        {...q} 
                        title={`${letter}${qIdx + 1}`}
                        value={technicalSkills[q.id]}
                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                      />
                    )})}
                    <Separator />
                  </div>
                  
                  {/* Section H: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{veterinaryTechnicalSkills.sectionH.title}</h3>
                    {veterinaryTechnicalSkills.sectionH.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                    <Separator />
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 17: Technical Skills (Cluster 3: Part 5 - R) */}
          <div id="step-17" className={step === 17 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-teal-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-teal-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 5)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 3: Veterinary & Animal Health Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section R: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{veterinaryTechnicalSkills.sectionR.title}</h3>
                    {veterinaryTechnicalSkills.sectionR.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 18: Technical Skills (Cluster 4: Part 1 - A & B) */}
          <div id="step-18" className={step === 18 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-cyan-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-cyan-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 1)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 4: Engineering, Infrastructure & Technical Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[engineeringTechnicalSkills.sectionA, engineeringTechnicalSkills.sectionB].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 19: Technical Skills (Cluster 4: Part 2 - C & D) */}
          <div id="step-19" className={step === 19 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-cyan-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-cyan-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 2)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 4: Engineering, Infrastructure & Technical Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[engineeringTechnicalSkills.sectionC, engineeringTechnicalSkills.sectionD].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 20: Technical Skills (Cluster 4: Part 3 - E & F) */}
          <div id="step-20" className={step === 20 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-cyan-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-cyan-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 3)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 4: Engineering, Infrastructure & Technical Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[engineeringTechnicalSkills.sectionE, engineeringTechnicalSkills.sectionF].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 21: Technical Skills (Cluster 4: Part 4 - G & H) */}
          <div id="step-21" className={step === 21 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-cyan-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-cyan-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 4)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 4: Engineering, Infrastructure & Technical Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section G: Rating */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{engineeringTechnicalSkills.sectionG.title}</h3>
                    {engineeringTechnicalSkills.sectionG.questions.map((q, qIdx) => {
                      const { letter } = getSectionStyle(engineeringTechnicalSkills.sectionG.title);
                      return (
                      <RatingQuestion 
                        key={q.id} 
                        {...q} 
                        title={`${letter}${qIdx + 1}`}
                        value={technicalSkills[q.id]}
                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                      />
                    )})}
                    <Separator />
                  </div>
                  
                  {/* Section H: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{engineeringTechnicalSkills.sectionH.title}</h3>
                    {engineeringTechnicalSkills.sectionH.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                    <Separator />
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 22: Technical Skills (Cluster 4: Part 5 - R) */}
          <div id="step-22" className={step === 22 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-cyan-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-cyan-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 5)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 4: Engineering, Infrastructure & Technical Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section R: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{engineeringTechnicalSkills.sectionR.title}</h3>
                    {engineeringTechnicalSkills.sectionR.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 23: Technical Skills (Cluster 5: Part 1 - A & B) */}
          <div id="step-23" className={step === 23 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-indigo-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 1)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 5: Business Development, Markets & Value Chains
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[businessTechnicalSkills.sectionA, businessTechnicalSkills.sectionB].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 24: Technical Skills (Cluster 5: Part 2 - C & D) */}
          <div id="step-24" className={step === 24 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-indigo-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 2)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 5: Business Development, Markets & Value Chains
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[businessTechnicalSkills.sectionC, businessTechnicalSkills.sectionD].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 25: Technical Skills (Cluster 5: Part 3 - E & F) */}
          <div id="step-25" className={step === 25 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-indigo-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 3)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 5: Business Development, Markets & Value Chains
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[businessTechnicalSkills.sectionE, businessTechnicalSkills.sectionF].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 26: Technical Skills (Cluster 5: Part 4 - G & H) */}
          <div id="step-26" className={step === 26 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-indigo-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 4)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 5: Business Development, Markets & Value Chains
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section G: Rating */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{businessTechnicalSkills.sectionG.title}</h3>
                    {businessTechnicalSkills.sectionG.questions.map((q, qIdx) => {
                      const { letter } = getSectionStyle(businessTechnicalSkills.sectionG.title);
                      return (
                      <RatingQuestion 
                        key={q.id} 
                        {...q} 
                        title={`${letter}${qIdx + 1}`}
                        value={technicalSkills[q.id]}
                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                      />
                    )})}
                    <Separator />
                  </div>
                  
                  {/* Section H: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{businessTechnicalSkills.sectionH.title}</h3>
                    {businessTechnicalSkills.sectionH.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                    <Separator />
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 27: Technical Skills (Cluster 5: Part 5 - R) */}
          <div id="step-27" className={step === 27 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-indigo-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 5)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 5: Business Development, Markets & Value Chains
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section R: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{businessTechnicalSkills.sectionR.title}</h3>
                    {businessTechnicalSkills.sectionR.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 28: Technical Skills (Cluster 6: Part 1 - A & B) */}
          <div id="step-28" className={step === 28 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-emerald-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-emerald-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 1)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 6: Land Administration, Planning & Mapping
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[landTechnicalSkills.sectionA, landTechnicalSkills.sectionB].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 29: Technical Skills (Cluster 6: Part 2 - C & D) */}
          <div id="step-29" className={step === 29 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-emerald-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-emerald-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 2)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 6: Land Administration, Planning & Mapping
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[landTechnicalSkills.sectionC, landTechnicalSkills.sectionD].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 30: Technical Skills (Cluster 6: Part 3 - E & H) */}
          <div id="step-30" className={step === 30 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-emerald-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-emerald-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 3)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 6: Land Administration, Planning & Mapping
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section E: Rating */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{landTechnicalSkills.sectionE.title}</h3>
                    {landTechnicalSkills.sectionE.questions.map((q, qIdx) => {
                      const { letter } = getSectionStyle(landTechnicalSkills.sectionE.title);
                      return (
                      <RatingQuestion 
                        key={q.id} 
                        {...q} 
                        title={`${letter}${qIdx + 1}`}
                        value={technicalSkills[q.id]}
                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                      />
                    )})}
                    <Separator />
                  </div>
                  
                  {/* Section H: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{landTechnicalSkills.sectionH.title}</h3>
                    {landTechnicalSkills.sectionH.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                    <Separator />
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 13: Technical Skills (Cluster 3: Part 1 - A & B) */}
          <div id="step-13" className={step === 13 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-blue-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 1)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 3: Veterinary & Animal Health Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[veterinaryTechnicalSkills.sectionA, veterinaryTechnicalSkills.sectionB].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 14: Technical Skills (Cluster 3: Part 2 - C & D) */}
          <div id="step-14" className={step === 14 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-blue-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 2)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 3: Veterinary & Animal Health Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[veterinaryTechnicalSkills.sectionC, veterinaryTechnicalSkills.sectionD].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 15: Technical Skills (Cluster 3: Part 3 - E & F) */}
          <div id="step-15" className={step === 15 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-blue-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 3)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 3: Veterinary & Animal Health Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[veterinaryTechnicalSkills.sectionE, veterinaryTechnicalSkills.sectionF].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 16: Technical Skills (Cluster 3: Part 4 - G & H) */}
          <div id="step-16" className={step === 16 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-blue-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 4)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 3: Veterinary & Animal Health Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section G: Rating */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{veterinaryTechnicalSkills.sectionG.title}</h3>
                    {veterinaryTechnicalSkills.sectionG.questions.map((q, qIdx) => {
                      const { letter } = getSectionStyle(veterinaryTechnicalSkills.sectionG.title);
                      return (
                      <RatingQuestion 
                        key={q.id} 
                        {...q} 
                        title={`${letter}${qIdx + 1}`}
                        value={technicalSkills[q.id]}
                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                      />
                    )})}
                    <Separator />
                  </div>
                  
                  {/* Section H: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{veterinaryTechnicalSkills.sectionH.title}</h3>
                    {veterinaryTechnicalSkills.sectionH.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                    <Separator />
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 17: Technical Skills (Cluster 3: Part 5 - R) */}
          <div id="step-17" className={step === 17 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-blue-500 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-500 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 5)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 3: Veterinary & Animal Health Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section R: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{veterinaryTechnicalSkills.sectionR.title}</h3>
                    {veterinaryTechnicalSkills.sectionR.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 18: Technical Skills (Cluster 4: Part 1 - A & B) */}
          <div id="step-18" className={step === 18 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-slate-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-slate-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 1)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 4: Engineering Infrastructure and Technical Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[engineeringTechnicalSkills.sectionA, engineeringTechnicalSkills.sectionB].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 19: Technical Skills (Cluster 4: Part 2 - C & D) */}
          <div id="step-19" className={step === 19 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-slate-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-slate-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 2)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 4: Engineering Infrastructure and Technical Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[engineeringTechnicalSkills.sectionC, engineeringTechnicalSkills.sectionD].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 20: Technical Skills (Cluster 4: Part 3 - E & F) */}
          <div id="step-20" className={step === 20 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-slate-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-slate-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 3)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 4: Engineering Infrastructure and Technical Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[engineeringTechnicalSkills.sectionE, engineeringTechnicalSkills.sectionF].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 21: Technical Skills (Cluster 4: Part 4 - G & H) */}
          <div id="step-21" className={step === 21 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-slate-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-slate-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 4)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 4: Engineering Infrastructure and Technical Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section G: Rating */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{engineeringTechnicalSkills.sectionG.title}</h3>
                    {engineeringTechnicalSkills.sectionG.questions.map((q, qIdx) => {
                      const { letter } = getSectionStyle(engineeringTechnicalSkills.sectionG.title);
                      return (
                      <RatingQuestion 
                        key={q.id} 
                        {...q} 
                        title={`${letter}${qIdx + 1}`}
                        value={technicalSkills[q.id]}
                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                      />
                    )})}
                    <Separator />
                  </div>
                  
                  {/* Section H: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{engineeringTechnicalSkills.sectionH.title}</h3>
                    {engineeringTechnicalSkills.sectionH.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                    <Separator />
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 22: Technical Skills (Cluster 4: Part 5 - R) */}
          <div id="step-22" className={step === 22 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-slate-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-slate-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 5)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 4: Engineering Infrastructure and Technical Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section R: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{engineeringTechnicalSkills.sectionR.title}</h3>
                    {engineeringTechnicalSkills.sectionR.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 23: Technical Skills (Cluster 5: Part 1 - A & B) */}
          <div id="step-23" className={step === 23 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-amber-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-amber-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 1)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 5: Business Development, Markets & Value Chains
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[businessTechnicalSkills.sectionA, businessTechnicalSkills.sectionB].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 24: Technical Skills (Cluster 5: Part 2 - C & D) */}
          <div id="step-24" className={step === 24 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-amber-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-amber-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 2)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 5: Business Development, Markets & Value Chains
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[businessTechnicalSkills.sectionC, businessTechnicalSkills.sectionD].map((section, idx) => (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  ))}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 25: Technical Skills (Cluster 5: Part 3 - E & F) */}
          <div id="step-25" className={step === 25 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-amber-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-amber-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 3)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 5: Business Development, Markets & Value Chains
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[businessTechnicalSkills.sectionE, businessTechnicalSkills.sectionF].map((section, idx) => (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  ))}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 26: Technical Skills (Cluster 5: Part 4 - G & H) */}
          <div id="step-26" className={step === 26 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-amber-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-amber-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 4)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 5: Business Development, Markets & Value Chains
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section G: Rating */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{businessTechnicalSkills.sectionG.title}</h3>
                    {businessTechnicalSkills.sectionG.questions.map((q) => (
                      <RatingQuestion 
                        key={q.id} 
                        {...q} 
                        value={technicalSkills[q.id]}
                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                      />
                    ))}
                    <Separator />
                  </div>
                  
                  {/* Section H: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{businessTechnicalSkills.sectionH.title}</h3>
                    {businessTechnicalSkills.sectionH.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                    <Separator />
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 27: Technical Skills (Cluster 5: Part 5 - R) */}
          <div id="step-27" className={step === 27 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-amber-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-amber-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 5)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 5: Business Development, Markets & Value Chains
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section R: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{businessTechnicalSkills.sectionR.title}</h3>
                    {businessTechnicalSkills.sectionR.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 28: Technical Skills (Cluster 6: Part 1 - A & B) */}
          <div id="step-28" className={step === 28 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-emerald-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-emerald-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 1)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 6: Land Administration, Planning & Mapping
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[landTechnicalSkills.sectionA, landTechnicalSkills.sectionB].map((section, idx) => (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  ))}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 29: Technical Skills (Cluster 6: Part 2 - C & D) */}
          <div id="step-29" className={step === 29 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-emerald-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-emerald-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 2)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 6: Land Administration, Planning & Mapping
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[landTechnicalSkills.sectionC, landTechnicalSkills.sectionD].map((section, idx) => (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  ))}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 30: Technical Skills (Cluster 6: Part 3 - E & H) */}
          <div id="step-30" className={step === 30 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-emerald-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-emerald-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 3)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 6: Land Administration, Planning & Mapping
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section E: Rating */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{landTechnicalSkills.sectionE.title}</h3>
                    {landTechnicalSkills.sectionE.questions.map((q, qIdx) => {
                      const { letter } = getSectionStyle(landTechnicalSkills.sectionE.title);
                      return (
                      <RatingQuestion 
                        key={q.id} 
                        {...q} 
                        title={`${letter}${qIdx + 1}`}
                        value={technicalSkills[q.id]}
                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                      />
                    )})}
                    <Separator />
                  </div>

                  {/* Section H: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{landTechnicalSkills.sectionH.title}</h3>
                    {landTechnicalSkills.sectionH.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                    <Separator />
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 31: Technical Skills (Cluster 6: Part 4 - R) */}
          <div id="step-31" className={step === 31 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-emerald-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-emerald-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 4)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 6: Land Administration, Planning & Mapping
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section R: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{landTechnicalSkills.sectionR.title}</h3>
                    {landTechnicalSkills.sectionR.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 32: Technical Skills (Cluster 7: Part 1 - A & B) */}
          <div id="step-32" className={step === 32 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-indigo-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 1)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 7: Corporate, Governance & Support Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[corporateTechnicalSkills.sectionA, corporateTechnicalSkills.sectionB].map((section, idx) => {
                    const { letter } = getSectionStyle(section.title);
                    return (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q, qIdx) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          title={`${letter}${qIdx + 1}`}
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  )})}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 33: Technical Skills (Cluster 7: Part 2 - C & D) */}
          <div id="step-33" className={step === 33 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-indigo-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 2)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 7: Corporate, Governance & Support Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {[corporateTechnicalSkills.sectionC, corporateTechnicalSkills.sectionD].map((section, idx) => (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      {section.questions.map((q) => (
                        <RatingQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                      ))}
                      <Separator />
                    </div>
                  ))}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 34: Technical Skills (Cluster 7: Part 3 - E & H) */}
          <div id="step-34" className={step === 34 ? "block space-y-8" : "hidden"}>
             <Card className="border-t-4 border-t-indigo-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 3)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 7: Corporate, Governance & Support Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section E: Rating */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{corporateTechnicalSkills.sectionE.title}</h3>
                    {corporateTechnicalSkills.sectionE.questions.map((q) => (
                      <RatingQuestion 
                        key={q.id} 
                        {...q} 
                        value={technicalSkills[q.id]}
                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                      />
                    ))}
                    <Separator />
                  </div>

                  {/* Section H: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{corporateTechnicalSkills.sectionH.title}</h3>
                    {corporateTechnicalSkills.sectionH.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                    <Separator />
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 35: Technical Skills (Cluster 7: Part 4 - R) */}
          <div id="step-35" className={step === 35 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-indigo-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-600 rounded-full">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Section 4: Technical Skills (Part 4)</CardTitle>
                  </div>
                  <CardDescription>
                    Cluster 7: Corporate, Governance & Support Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Section R: Text */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">{corporateTechnicalSkills.sectionR.title}</h3>
                    {corporateTechnicalSkills.sectionR.questions.map((q) => (
                       <TextQuestion 
                          key={q.id} 
                          {...q} 
                          value={technicalSkills[q.id]}
                          onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                        />
                    ))}
                  </div>
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 40: Executive Skills (Part G) */}
          <div id="step-40" className={step === 40 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-red-600 shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-red-600 rounded-full">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Executive Leadership Skills Audit (Part 4)</CardTitle>
                </div>
                <CardDescription>
                  Role: {getExecutiveGrade(selectedPosition)}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {['sectionG'].map((secKey) => {
                   const section = (executiveTechnicalSkills as any)[secKey];
                   if (!section) return null;
                   const grade = getExecutiveGrade(selectedPosition);
                   const specificQuestions = getSpecificQuestions(section, grade);
                   const { icon: SectionIcon, color: sectionColor, letter } = getSectionStyle(section.title);
                   
                   return (
                      <div key={secKey} className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                          <div className={`p-1.5 rounded-lg ${sectionColor.replace('text-', 'bg-').replace('600', '100')}`}>
                            <SectionIcon className={`h-6 w-6 ${sectionColor}`} />
                          </div>
                          {section.title}
                        </h3>
                        {section.questions.map((q: any, idx: number) => {
                             const questionNumber = `${letter}${idx + 1}`;
                             return (
                               <RatingQuestion 
                                 key={q.id} 
                                 {...q} 
                                 title={questionNumber}
                                 icon={SectionIcon}
                                 iconColor={sectionColor}
                                 value={technicalSkills[q.id]}
                                 onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                 customLabels={executiveSkillLabels}
                               />
                             )
                        })}
                        {specificQuestions && specificQuestions.length > 0 && (
                          <div className="pl-4 border-l-4 border-red-200 mt-4 space-y-4">
                              <h4 className="font-semibold text-red-800">Role Specific: {grade}</h4>
                              {specificQuestions.map((q: any, idx: number) => {
                                  const questionNumber = `${letter}${section.questions.length + idx + 1}`;
                                  return (
                                      <RatingQuestion 
                                        key={q.id} 
                                        {...q} 
                                        title={questionNumber}
                                        icon={SectionIcon}
                                        iconColor={sectionColor}
                                        value={technicalSkills[q.id]}
                                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                        customLabels={executiveSkillLabels}
                                      />
                                  )
                              })}
                          </div>
                        )}
                        <Separator />
                      </div>
                   );
                })}
              </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 41: Executive Skills (Part H) */}
          <div id="step-41" className={step === 41 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-red-600 shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-red-600 rounded-full">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Executive Leadership Skills Audit (Part 5)</CardTitle>
                </div>
                <CardDescription>
                  Role: {getExecutiveGrade(selectedPosition)}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {['sectionH'].map((secKey) => {
                   const section = (executiveTechnicalSkills as any)[secKey];
                   if (!section) return null;
                   const grade = getExecutiveGrade(selectedPosition);
                   const specificQuestions = getSpecificQuestions(section, grade);
                   const { icon: SectionIcon, color: sectionColor, letter } = getSectionStyle(section.title);
                   
                   return (
                      <div key={secKey} className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                          <div className={`p-1.5 rounded-lg ${sectionColor.replace('text-', 'bg-').replace('600', '100')}`}>
                            <SectionIcon className={`h-6 w-6 ${sectionColor}`} />
                          </div>
                          {section.title}
                        </h3>
                        {section.questions.map((q: any, idx: number) => {
                             const questionNumber = `${letter}${idx + 1}`;
                             return (
                               <RatingQuestion 
                                 key={q.id} 
                                 {...q} 
                                 title={questionNumber}
                                 icon={SectionIcon}
                                 iconColor={sectionColor}
                                 value={technicalSkills[q.id]}
                                 onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                 customLabels={executiveSkillLabels}
                               />
                             )
                        })}
                        {specificQuestions && specificQuestions.length > 0 && (
                          <div className="pl-4 border-l-4 border-red-200 mt-4 space-y-4">
                              <h4 className="font-semibold text-red-800">Role Specific: {grade}</h4>
                              {specificQuestions.map((q: any, idx: number) => {
                                  const questionNumber = `${letter}${section.questions.length + idx + 1}`;
                                  return (
                                      <RatingQuestion 
                                        key={q.id} 
                                        {...q} 
                                        title={questionNumber}
                                        icon={SectionIcon}
                                        iconColor={sectionColor}
                                        value={technicalSkills[q.id]}
                                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                        customLabels={executiveSkillLabels}
                                      />
                                  )
                              })}
                          </div>
                        )}
                        <Separator />
                      </div>
                   );
                })}
              </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 42: Executive Skills (Part I) */}
          <div id="step-42" className={step === 42 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-red-600 shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-red-600 rounded-full">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Executive Leadership Skills Audit (Part 6)</CardTitle>
                </div>
                <CardDescription>
                  Role: {getExecutiveGrade(selectedPosition)}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {['sectionI'].map((secKey) => {
                   const section = (executiveTechnicalSkills as any)[secKey];
                   if (!section) return null;
                   const grade = getExecutiveGrade(selectedPosition);
                   const specificQuestions = getSpecificQuestions(section, grade);
                   const { icon: SectionIcon, color: sectionColor, letter } = getSectionStyle(section.title);
                   
                   return (
                      <div key={secKey} className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                          <div className={`p-1.5 rounded-lg ${sectionColor.replace('text-', 'bg-').replace('600', '100')}`}>
                            <SectionIcon className={`h-6 w-6 ${sectionColor}`} />
                          </div>
                          {section.title}
                        </h3>
                        {section.questions.map((q: any, idx: number) => {
                             const questionNumber = `${letter}${idx + 1}`;
                             return (
                               <RatingQuestion 
                                 key={q.id} 
                                 {...q} 
                                 title={questionNumber}
                                 icon={SectionIcon}
                                 iconColor={sectionColor}
                                 value={technicalSkills[q.id]}
                                 onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                 customLabels={executiveSkillLabels}
                               />
                             )
                        })}
                        {specificQuestions && specificQuestions.length > 0 && (
                          <div className="pl-4 border-l-4 border-red-200 mt-4 space-y-4">
                              <h4 className="font-semibold text-red-800">Role Specific: {grade}</h4>
                              {specificQuestions.map((q: any, idx: number) => {
                                  const questionNumber = `${letter}${section.questions.length + idx + 1}`;
                                  return (
                                      <RatingQuestion 
                                        key={q.id} 
                                        {...q} 
                                        title={questionNumber}
                                        icon={SectionIcon}
                                        iconColor={sectionColor}
                                        value={technicalSkills[q.id]}
                                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                                        customLabels={executiveSkillLabels}
                                      />
                                  )
                              })}
                          </div>
                        )}
                        <Separator />
                      </div>
                   );
                })}
              </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 43: Executive Skills (Part K & R) */}
          <div id="step-43" className={step === 43 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-red-600 shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-red-600 rounded-full">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Executive Leadership Skills Audit (Part 7)</CardTitle>
                </div>
                <CardDescription>
                  Role: {getExecutiveGrade(selectedPosition)}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {['sectionK', 'sectionR'].map((secKey) => {
                   const section = (executiveTechnicalSkills as any)[secKey];
                   if (!section) return null;
                   const { icon: SectionIcon, color: sectionColor } = getSectionStyle(section.title);
                   
                   return (
                      <div key={secKey} className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                          <div className={`p-1.5 rounded-lg ${sectionColor.replace('text-', 'bg-').replace('600', '100')}`}>
                            <SectionIcon className={`h-6 w-6 ${sectionColor}`} />
                          </div>
                          {section.title}
                        </h3>
                        {section.questions.map((q: any) => (
                           <TextQuestion 
                              key={q.id} 
                              {...q} 
                              icon={SectionIcon}
                              iconColor={sectionColor}
                              value={technicalSkills[q.id]}
                              onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                            />
                        ))}
                        <Separator />
                      </div>
                   );
                })}
              </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 50: Training & Development (Common) */}
          <div id="step-50" className={step === 50 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-purple-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-purple-600 rounded-full">
                      <GraduationCap className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{trainingData.title}</CardTitle>
                  </div>
                  <CardDescription>
                    Please provide information about your training and development needs.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {trainingData.questions.map((q, idx) => {
                    const questionNumber = `5${String.fromCharCode(97 + idx)}`;
                    if (q.type === 'checkbox') {
                      return (
                        <MultiSelectQuestion
                          key={q.id}
                          {...q}
                          title={questionNumber}
                          value={technicalSkills[q.id]}
                          onChange={(val: string) => handleTechSkillChange(q.id, val)}
                        />
                      );
                    }
                    if (q.type === 'select') {
                      return (
                        <SelectQuestion
                          key={q.id}
                          {...q}
                          title={questionNumber}
                          value={technicalSkills[q.id]}
                          onChange={(val: string) => handleTechSkillChange(q.id, val)}
                        />
                      );
                    }
                    return (
                      <TextQuestion
                        key={q.id}
                        {...q}
                        title={questionNumber}
                        value={technicalSkills[q.id]}
                        onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                      />
                    );
                  })}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="button" size="lg" onClick={nextStep} className="w-full sm:w-auto text-lg px-8">Next Step</Button>
            </div>
          </div>

          {/* STEP 51: Challenges (Common - FINAL) */}
          <div id="step-51" className={step === 51 ? "block space-y-8" : "hidden"}>
            <Card className="border-t-4 border-t-orange-600 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-orange-600 rounded-full">
                      <AlertTriangle className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{challengesData.title}</CardTitle>
                  </div>
                  <CardDescription>
                    Please share any challenges you face in your role.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {challengesData.questions.map((q, idx) => (
                    <TextQuestion
                      key={q.id}
                      {...q}
                      title={`6${String.fromCharCode(97 + idx)}`}
                      value={technicalSkills[q.id]}
                      onChange={(e: any) => handleTechSkillChange(q.id, e.target.value)}
                    />
                  ))}
                </CardContent>
            </Card>
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" size="lg" onClick={prevStep} className="w-full sm:w-auto text-lg px-8">Back</Button>
              <Button type="submit" size="lg" className="w-full sm:w-auto text-lg px-8">Submit Assessment</Button>
            </div>
          </div>

          {/* Hidden input for aggregating technical skills - Placed here to ensure it is always submitted regardless of active step */}
          <input type="hidden" name="technicalSkillsResponse" value={JSON.stringify(technicalSkills)} />
        </form>
      </div>
    </div>
  )
}
