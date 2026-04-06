'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase, Skill } from '@/lib/supabase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, TrendingUp, Code, Database, Cloud, Brain } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4'];

const CATEGORY_ICONS: Record<string, any> = {
  programming: Code,
  databases: Database,
  cloud: Cloud,
  data: Brain,
};

export default function Dashboard() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryStats, setCategoryStats] = useState<{ name: string; value: number }[]>([]);

  useEffect(() => {
    loadSkills();
  }, []);

  async function loadSkills() {
    try {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('demand_score', { ascending: false })
        .limit(20);

      if (error) throw error;

      if (data) {
        setSkills(data);

        const categoryMap = new Map<string, number>();
        data.forEach((skill) => {
          const count = categoryMap.get(skill.category) || 0;
          categoryMap.set(skill.category, count + 1);
        });

        const stats = Array.from(categoryMap.entries()).map(([name, value]) => ({
          name: name.charAt(0).toUpperCase() + name.slice(1),
          value,
        }));
        setCategoryStats(stats);
      }
    } catch (error) {
      console.error('Error loading skills:', error);
    } finally {
      setLoading(false);
    }
  }

  const topSkills = skills.slice(0, 10);
  const chartData = topSkills.map((skill) => ({
    name: skill.name,
    demand: skill.demand_score,
  }));

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <h1 className="text-4xl font-bold text-slate-900">Market Dashboard</h1>
            <p className="text-slate-600 mt-2">Analyze job market trends and in-demand skills</p>
          </div>
          <Link href="/analyzer">
            <Button size="lg">
              Analyze Resume
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Total Skills Tracked</CardDescription>
                  <CardTitle className="text-4xl">{skills.length}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-500">Across all categories</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Top Skill</CardDescription>
                  <CardTitle className="text-2xl">{topSkills[0]?.name || 'N/A'}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-500">Most in-demand skill</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Categories</CardDescription>
                  <CardTitle className="text-4xl">{categoryStats.length}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-500">Different skill categories</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle>Top 10 In-Demand Skills</CardTitle>
                  <CardDescription>Skills mentioned most frequently in job descriptions</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="demand" fill="#3b82f6" name="Demand Score" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Skills by Category</CardTitle>
                  <CardDescription>Distribution of skills across categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryStats}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>All Tracked Skills</CardTitle>
                <CardDescription>Complete list of skills identified in the job market</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {skills.map((skill) => {
                    const Icon = CATEGORY_ICONS[skill.category] || TrendingUp;
                    return (
                      <div
                        key={skill.id}
                        className="flex items-center gap-3 p-3 border rounded-lg hover:shadow-md transition-shadow"
                      >
                        <Icon className="w-5 h-5 text-slate-600" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-slate-900 truncate">{skill.name}</p>
                          <p className="text-xs text-slate-500">{skill.category}</p>
                        </div>
                        <Badge variant="secondary">{skill.demand_score}</Badge>
                      </div>
                    );
                  })}
                </div>
                {skills.length === 0 && (
                  <div className="text-center py-12 text-slate-500">
                    <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg">No skills data available yet</p>
                    <p className="text-sm mt-2">Start analyzing resumes to see market trends</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
