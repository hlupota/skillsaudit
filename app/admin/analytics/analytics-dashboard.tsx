'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Treemap
} from 'recharts'
import { ArrowLeft, Download, BarChart as BarChartIcon } from 'lucide-react'

// Colors for charts
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

export default function AnalyticsDashboard({ employees }: { employees: any[] }) {
  const [activeTab, setActiveTab] = useState('demographics')

  // --- DATA PROCESSING ---

  // 1. Demographics
  const clusterData = employees.reduce((acc: any, curr) => {
    const cluster = curr.cluster || 'Unknown';
    acc[cluster] = (acc[cluster] || 0) + 1;
    return acc;
  }, {});
  const clusterChartData = Object.keys(clusterData).map(key => ({ name: key.substring(0, 15) + '...', fullName: key, value: clusterData[key] }));

  const genderData = employees.reduce((acc: any, curr) => {
    const gender = curr.gender || 'Unknown';
    acc[gender] = (acc[gender] || 0) + 1;
    return acc;
  }, {});
  const genderChartData = Object.keys(genderData).map(key => ({ name: key, value: genderData[key] }));

  const ageData = employees.reduce((acc: any, curr) => {
    const age = curr.age || 0;
    let group = 'Unknown';
    if (age > 0 && age < 30) group = '< 30';
    else if (age >= 30 && age <= 39) group = '30-39';
    else if (age >= 40 && age <= 49) group = '40-49';
    else if (age >= 50) group = '50+';
    
    if (age > 0) {
        acc[group] = (acc[group] || 0) + 1;
    }
    return acc;
  }, {});
  const ageChartData = [
    { name: '< 30', value: ageData['< 30'] || 0 },
    { name: '30-39', value: ageData['30-39'] || 0 },
    { name: '40-49', value: ageData['40-49'] || 0 },
    { name: '50+', value: ageData['50+'] || 0 },
  ];

  const provinceData = employees.reduce((acc: any, curr) => {
    const province = curr.province || 'Unknown';
    acc[province] = (acc[province] || 0) + 1;
    return acc;
  }, {});
  const provinceChartData = Object.keys(provinceData).map(key => ({ name: key, value: provinceData[key] }));

  const districtData = employees.reduce((acc: any, curr) => {
    const district = curr.district || 'Unknown';
    acc[district] = (acc[district] || 0) + 1;
    return acc;
  }, {});
  const districtChartData = Object.keys(districtData).map(key => ({ name: key, value: districtData[key] }));

  // 2. Skills Proficiency (Overall)
  // Calculate averages for soft skills
  // Robustly handle missing DB column data by checking JSON as fallback
  const softSkillsDB = ['soft_communication', 'soft_problemSolving', 'soft_adaptability', 'soft_timeManagement', 'soft_networking'];
  const softSkillsJSON = ['gen_2A', 'gen_2B', 'gen_2C', 'gen_2D', 'gen_2E'];
  const softSkillsLabels = ['Communication', 'Problem Solving', 'Adaptability', 'Time Mgmt', 'Networking'];

  const softSkillsAvg = softSkillsLabels.map((label, index) => {
    let sum = 0;
    let count = 0;
    
    employees.forEach(emp => {
        let val = emp[softSkillsDB[index]]; // Try DB column first
        
        // If DB column is null/0, try JSON
        if (!val) {
            try {
                const skills = JSON.parse(emp.technicalSkillsResponse || '{}');
                val = parseInt(skills[softSkillsJSON[index]]);
            } catch (e) {}
        }

        if (val && !isNaN(val)) {
            sum += val;
            count++;
        }
    });

    return { 
        subject: label, 
        A: count > 0 ? (sum / count).toFixed(2) : "0.00", 
        fullMark: 5 
    };
  });

  // Digital Skills (General) - Extract from JSON because DB columns might be empty due to form mismatch
  const digitalSkillsMapping = ['dig_3A', 'dig_3B', 'dig_3C', 'dig_3D', 'dig_3E'];
  const digitalSkillsLabels = ['Dig. Comm', 'Data Mgmt', 'AgriTech', 'Cybersec', 'Innovation'];

  const digitalSkillsAvg = digitalSkillsMapping.map((key, index) => {
    let sum = 0;
    let count = 0;
    employees.forEach(emp => {
        try {
            const skills = JSON.parse(emp.technicalSkillsResponse || '{}');
            const val = parseInt(skills[key]);
            if (!isNaN(val)) {
                sum += val;
                count++;
            }
        } catch (e) {}
    });
    return { 
        subject: digitalSkillsLabels[index], 
        A: count > 0 ? (sum / count).toFixed(2) : "0.00", 
        fullMark: 5 
    };
  });

  // 3. Cluster Dashboards
  const [selectedCluster, setSelectedCluster] = useState(Object.keys(clusterData)[0] || '');
  
  // Helper to parse technical skills and group by section
  const getClusterTechnicalProfile = (clusterName: string) => {
    const clusterEmployees = employees.filter(e => e.cluster === clusterName);
    if (clusterEmployees.length === 0) return [];

    const sectionScores: any = { A: [], B: [], C: [], D: [], E: [], F: [], G: [] };
    
    clusterEmployees.forEach(emp => {
        try {
            const skills = JSON.parse(emp.technicalSkillsResponse || '{}');
            Object.keys(skills).forEach(key => {
                const section = key.charAt(0).toUpperCase(); // 'A', 'B', etc.
                const val = parseInt(skills[key]);
                if (sectionScores[section] && !isNaN(val)) {
                    sectionScores[section].push(val);
                }
            });
        } catch (e) {}
    });

    // Calculate averages
    return Object.keys(sectionScores).map(sec => {
        const scores = sectionScores[sec];
        const avg = scores.length > 0 ? (scores.reduce((a: number, b: number) => a + b, 0) / scores.length) : 0;
        return { subject: `Section ${sec}`, A: avg.toFixed(2), fullMark: 5 };
    });
  };

  const currentClusterProfile = getClusterTechnicalProfile(selectedCluster);

  // Helper to get averages for specific question sections (E.g. "F1", "F2")
  const getSectionQuestionAverages = (sectionChar: string, keyPrefixFilter: string = '') => {
    const questionSums: {[key: string]: {sum: number, count: number}} = {};
    
    employees.forEach(emp => {
        try {
            const skills = JSON.parse(emp.technicalSkillsResponse || '{}');
            Object.keys(skills).forEach(key => {
                 // If a filter is provided (e.g. 'exec_'), ensure key starts with it
                 if (keyPrefixFilter && !key.startsWith(keyPrefixFilter)) return;

                 // Check for section char in the ID (e.g. _F1)
                 // Typically keys are "ext_F1", "vet_F1". We split by '_'
                 const parts = key.split('_');
                 // Ensure we have at least 2 parts and the second part starts with the section char
                 if (parts.length >= 2) {
                     const qIdPart = parts[1]; // "F1" or "F1D" etc.
                     if (qIdPart.startsWith(sectionChar)) {
                        // Normalize qId to just the first 2 chars if possible (e.g. F1) to group F1 across clusters?
                        // Or keep full ID? "F1" is standard across clusters in my mapping.
                        // Let's take the first 2 characters of the ID part (e.g. F1)
                        const normalizedId = qIdPart.substring(0, 2); 
                        
                        const val = parseInt(skills[key]);
                        if (!isNaN(val)) {
                            if (!questionSums[normalizedId]) questionSums[normalizedId] = {sum: 0, count: 0};
                            questionSums[normalizedId].sum += val;
                            questionSums[normalizedId].count += 1;
                        }
                     }
                 }
            });
        } catch (e) {}
    });

    return Object.keys(questionSums).sort().map(qId => ({
        subject: `Q.${qId}`, 
        A: (questionSums[qId].sum / questionSums[qId].count).toFixed(2),
        fullMark: 5
    }));
  };

  // 4. Digital & Technology Readiness (Detailed)
  const getDigitalReadiness = () => {
    // Combine general digital skills with Section E (Technical Digital Proficiency)
    // We already have digitalSkillsAvg for the general part.
    // Let's get Section E averages
    const sectionEData = getSectionQuestionAverages('E');
    return { general: digitalSkillsAvg, technical: sectionEData };
  };
  const digitalReadiness = getDigitalReadiness();

  // 5. Climate & Resilience (Section F)
  const climateData = getSectionQuestionAverages('F');

  // 6. Future Skills (Section H & K) - Text Analysis
  const getTextResponses = (pattern: string) => {
    const responses: string[] = [];
    employees.forEach(emp => {
        try {
            const skills = JSON.parse(emp.technicalSkillsResponse || '{}');
            Object.keys(skills).forEach(key => {
                if (key.includes(pattern)) {
                    const val = skills[key];
                    if (val && typeof val === 'string' && val.trim().length > 0) {
                        responses.push(val);
                    }
                }
            });
        } catch (e) {}
    });
    return responses.slice(0, 50); // Limit to 50 recent responses
  };
  const futureSkillsResponses = [...getTextResponses('_H'), ...getTextResponses('_K'), ...getTextResponses('train_Q3')];

  // 7. Training & Capacity (Section 5)
  const getTrainingData = () => {
    const willingness = { Yes: 0, No: 0 };
    const methods: {[key: string]: number} = {};
    
    employees.forEach(emp => {
        try {
            const skills = JSON.parse(emp.technicalSkillsResponse || '{}');
            
            // Q2: Willingness
            const w = skills['train_Q2'];
            if (w === 'Yes') willingness.Yes++;
            else if (w === 'No') willingness.No++;

            // Q4: Methods (Array or String)
            const m = skills['train_Q4'];
            if (Array.isArray(m)) {
                m.forEach((method: string) => {
                    methods[method] = (methods[method] || 0) + 1;
                });
            } else if (typeof m === 'string') {
                 methods[m] = (methods[m] || 0) + 1;
            }
        } catch (e) {}
    });

    return {
        willingness: [
            { name: 'Willing', value: willingness.Yes },
            { name: 'Not Willing', value: willingness.No }
        ],
        methods: Object.keys(methods).map(k => ({ name: k, value: methods[k] }))
    };
  };
  const trainingData = getTrainingData();

  // 8. Challenges (Section 6 & R)
  const challengesResponses = [...getTextResponses('chall_Q'), ...getTextResponses('_R')];

  // 9. Executive Leadership (Section I & H for Execs)
  // We filter for employees with "Director" or similar in position/grade or just look for 'exec_' keys
  const getExecutiveProfile = () => {
    const sectionIScores = getSectionQuestionAverages('I', 'exec_'); // Only exec_I questions
    const sectionHScores = getSectionQuestionAverages('H', 'exec_'); // Only exec_H questions
    return { sectionI: sectionIScores, sectionH: sectionHScores };
  };
  const executiveProfile = getExecutiveProfile();


  // --- TABS CONFIG ---
  const tabs = [
    { id: 'demographics', label: '1. Demographics' },
    { id: 'skills', label: '2. Skills Proficiency' },
    { id: 'clusters', label: '3. Cluster Dashboards' },
    { id: 'digital', label: '4. Digital Readiness' },
    { id: 'climate', label: '5. Climate & Resilience' },
    { id: 'future', label: '6. Future Skills' },
    { id: 'training', label: '7. Training' },
    { id: 'challenges', label: '8. Challenges' },
    { id: 'executive', label: '9. Executive Leadership' },
  ];

  return (
    <div className="space-y-6">
        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto pb-2 gap-2 border-b">
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 text-sm font-medium whitespace-nowrap rounded-t-lg transition-colors ${
                        activeTab === tab.id 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-white text-gray-600 hover:bg-gray-100'
                    }`}
                >
                    {tab.label}
                </button>
            ))}
        </div>

        {/* SECTION 1: DEMOGRAPHICS */}
        {activeTab === 'demographics' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="col-span-1 md:col-span-2">
                    <CardHeader>
                        <CardTitle>Workforce Distribution by Cluster</CardTitle>
                        <CardDescription>Number of staff members per cluster</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={clusterChartData} layout="vertical" margin={{ left: 50, right: 50 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis dataKey="name" type="category" width={150} />
                                <Tooltip content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                    return (
                                        <div className="bg-white p-2 border shadow-sm rounded">
                                        <p className="font-bold">{payload[0].payload.fullName}</p>
                                        <p>Staff: {payload[0].value}</p>
                                        </div>
                                    );
                                    }
                                    return null;
                                }} />
                                <Legend />
                                <Bar dataKey="value" fill="#8884d8" name="Staff Count" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Gender Distribution</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={genderChartData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }: { name?: string; percent?: number }) => `${name || ''} ${((percent || 0) * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {genderChartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Age Profile</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={ageChartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="value" fill="#82ca9d" name="Staff Count" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="col-span-1 md:col-span-2">
                    <CardHeader>
                        <CardTitle>Registrants by Province</CardTitle>
                        <CardDescription>Geographic distribution across provinces</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={provinceChartData} layout="vertical" margin={{ left: 50, right: 50, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis dataKey="name" type="category" width={150} />
                                <Tooltip />
                                <Bar dataKey="value" fill="#FF8042" name="Registrants" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="col-span-1 md:col-span-2">
                    <CardHeader>
                        <CardTitle>Registrants by District</CardTitle>
                        <CardDescription>Breakdown by district</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[500px]">
                         <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={districtChartData} layout="vertical" margin={{ left: 50, right: 50, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis dataKey="name" type="category" width={150} />
                                <Tooltip />
                                <Bar dataKey="value" fill="#00C49F" name="Registrants" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        )}

        {/* SECTION 2: SKILLS PROFICIENCY */}
        {activeTab === 'skills' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Overall Soft Skills Profile</CardTitle>
                        <CardDescription>Average proficiency levels (1-5)</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={softSkillsAvg}>
                                <PolarGrid />
                                <PolarAngleAxis dataKey="subject" />
                                <PolarRadiusAxis angle={30} domain={[0, 5]} />
                                <Radar name="Average Score" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                                <Tooltip />
                            </RadarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Overall Digital Skills Profile</CardTitle>
                        <CardDescription>Average proficiency levels (1-5)</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={digitalSkillsAvg}>
                                <PolarGrid />
                                <PolarAngleAxis dataKey="subject" />
                                <PolarRadiusAxis angle={30} domain={[0, 5]} />
                                <Radar name="Average Score" dataKey="A" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                                <Tooltip />
                            </RadarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        )}

        {/* SECTION 3: CLUSTER DASHBOARDS */}
        {activeTab === 'clusters' && (
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <label className="font-medium text-gray-700">Select Cluster:</label>
                    <select 
                        value={selectedCluster} 
                        onChange={(e) => setSelectedCluster(e.target.value)}
                        className="p-2 border rounded-md shadow-sm bg-white"
                    >
                        {Object.keys(clusterData).map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Technical Competency Profile: {selectedCluster}</CardTitle>
                            <CardDescription>Average scores across technical sections (A-G)</CardDescription>
                        </CardHeader>
                        <CardContent className="h-[400px]">
                            {currentClusterProfile.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={currentClusterProfile}>
                                        <PolarGrid />
                                        <PolarAngleAxis dataKey="subject" />
                                        <PolarRadiusAxis angle={30} domain={[0, 5]} />
                                        <Radar name={selectedCluster} dataKey="A" stroke="#FFBB28" fill="#FFBB28" fillOpacity={0.6} />
                                        <Tooltip />
                                        <Legend />
                                    </RadarChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-500">
                                    No technical skills data available for this cluster.
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Lowest Scoring Competencies</CardTitle>
                            <CardDescription>Areas requiring immediate attention</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="space-y-4">
                                {currentClusterProfile
                                    .sort((a: any, b: any) => parseFloat(a.A) - parseFloat(b.A))
                                    .slice(0, 5)
                                    .map((item: any, idx) => (
                                        <div key={idx} className="space-y-1">
                                            <div className="flex justify-between text-sm">
                                                <span className="font-medium">{item.subject}</span>
                                                <span className="text-gray-500">{item.A}/5.00</span>
                                            </div>
                                            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-red-400 rounded-full" 
                                                    style={{ width: `${(parseFloat(item.A) / 5) * 100}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))
                                }
                                {currentClusterProfile.length === 0 && (
                                    <div className="text-gray-500 text-center py-8">No data available</div>
                                )}
                             </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        )}

        {/* SECTION 4: DIGITAL READINESS */}
        {activeTab === 'digital' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>General Digital Skills</CardTitle>
                        <CardDescription>Self-assessment across standard digital competencies</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={digitalReadiness.general}>
                                <PolarGrid />
                                <PolarAngleAxis dataKey="subject" />
                                <PolarRadiusAxis angle={30} domain={[0, 5]} />
                                <Radar name="General" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                                <Tooltip />
                            </RadarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Technical Digital Proficiency (Section E)</CardTitle>
                        <CardDescription>Application of digital tools in technical workflows</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[400px]">
                         {digitalReadiness.technical.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={digitalReadiness.technical}>
                                    <PolarGrid />
                                    <PolarAngleAxis dataKey="subject" />
                                    <PolarRadiusAxis angle={30} domain={[0, 5]} />
                                    <Radar name="Technical" dataKey="A" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                                    <Tooltip />
                                </RadarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-500">
                                No technical digital skills data available.
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        )}

        {/* SECTION 5: CLIMATE & RESILIENCE */}
        {activeTab === 'climate' && (
            <Card>
                <CardHeader>
                    <CardTitle>Climate-Smart Agriculture Competencies</CardTitle>
                    <CardDescription>Proficiency in climate adaptation and sustainability (Section F)</CardDescription>
                </CardHeader>
                <CardContent className="h-[500px]">
                    {climateData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={climateData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="subject" />
                                <YAxis domain={[0, 5]} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="A" fill="#00C49F" name="Average Score" />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-500">
                            No climate competency data available.
                        </div>
                    )}
                </CardContent>
            </Card>
        )}

        {/* SECTION 6: FUTURE SKILLS */}
        {activeTab === 'future' && (
            <Card>
                <CardHeader>
                    <CardTitle>Future Skills & Strategic Needs</CardTitle>
                    <CardDescription>Employee identified future skill requirements</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4 h-[500px] overflow-y-auto pr-4">
                        {futureSkillsResponses.length > 0 ? (
                            futureSkillsResponses.map((resp, i) => (
                                <div key={i} className="p-4 bg-slate-50 rounded-lg border text-sm">
                                    "{resp}"
                                </div>
                            ))
                        ) : (
                            <div className="text-center text-gray-500 py-10">No responses recorded.</div>
                        )}
                    </div>
                </CardContent>
            </Card>
        )}

        {/* SECTION 7: TRAINING */}
        {activeTab === 'training' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Willingness to Reskill/Upskill</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={trainingData.willingness}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    <Cell fill="#00C49F" />
                                    <Cell fill="#FF8042" />
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Preferred Training Methods</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={trainingData.methods} layout="vertical" margin={{ left: 50 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis dataKey="name" type="category" width={150} />
                                <Tooltip />
                                <Bar dataKey="value" fill="#8884d8" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        )}

        {/* SECTION 8: CHALLENGES */}
        {activeTab === 'challenges' && (
            <Card>
                <CardHeader>
                    <CardTitle>Challenges & Constraints</CardTitle>
                    <CardDescription>Reported operational and systemic challenges</CardDescription>
                </CardHeader>
                <CardContent>
                     <div className="space-y-4 h-[500px] overflow-y-auto pr-4">
                        {challengesResponses.length > 0 ? (
                            challengesResponses.map((resp, i) => (
                                <div key={i} className="p-4 bg-red-50 rounded-lg border border-red-100 text-sm">
                                    <div className="flex gap-2">
                                        <div className="min-w-1 w-1 bg-red-400 rounded-full"></div>
                                        <p className="text-gray-800">{resp}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                             <div className="text-center text-gray-500 py-10">No challenges recorded.</div>
                        )}
                    </div>
                </CardContent>
            </Card>
        )}

        {/* SECTION 9: EXECUTIVE LEADERSHIP */}
        {activeTab === 'executive' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Executive: Strategic Leadership (Section H)</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[400px]">
                        {executiveProfile.sectionH.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={executiveProfile.sectionH}>
                                    <PolarGrid />
                                    <PolarAngleAxis dataKey="subject" />
                                    <PolarRadiusAxis angle={30} domain={[0, 5]} />
                                    <Radar name="Leadership" dataKey="A" stroke="#FFBB28" fill="#FFBB28" fillOpacity={0.6} />
                                    <Tooltip />
                                </RadarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-500">
                                No executive leadership data.
                            </div>
                        )}
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Executive: Digital Strategy (Section I)</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[400px]">
                        {executiveProfile.sectionI.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={executiveProfile.sectionI}>
                                    <PolarGrid />
                                    <PolarAngleAxis dataKey="subject" />
                                    <PolarRadiusAxis angle={30} domain={[0, 5]} />
                                    <Radar name="Strategy" dataKey="A" stroke="#0088FE" fill="#0088FE" fillOpacity={0.6} />
                                    <Tooltip />
                                </RadarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-500">
                                No executive digital data.
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        )}
    </div>
  )
}
