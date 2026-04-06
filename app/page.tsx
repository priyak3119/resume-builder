import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartBar as BarChart3, FileText, Target, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            AI Job Market Analyzer
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Optimize your resume, analyze job matches, and understand market trends with AI-powered insights
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/analyzer">
              <Button size="lg" className="text-lg px-8">
                Analyze Resume
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="text-lg px-8">
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <FileText className="w-12 h-12 text-blue-600 mb-2" />
              <CardTitle>Resume Analysis</CardTitle>
              <CardDescription>
                Upload your resume and extract skills automatically using AI
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <Target className="w-12 h-12 text-green-600 mb-2" />
              <CardTitle>Job Matching</CardTitle>
              <CardDescription>
                Compare your skills against job descriptions and get match scores
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <TrendingUp className="w-12 h-12 text-orange-600 mb-2" />
              <CardTitle>Market Insights</CardTitle>
              <CardDescription>
                Discover trending skills and understand market demand
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <BarChart3 className="w-12 h-12 text-purple-600 mb-2" />
              <CardTitle>Recommendations</CardTitle>
              <CardDescription>
                Get personalized recommendations to improve your profile
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="bg-slate-900 text-white border-0">
          <CardHeader>
            <CardTitle className="text-3xl mb-4">How It Works</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-2">Upload Resume</h3>
                <p className="text-slate-300">
                  Upload your resume in text format and let our AI extract your skills
                </p>
              </div>
              <div>
                <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-2">Add Job Description</h3>
                <p className="text-slate-300">
                  Paste the job description you're interested in for analysis
                </p>
              </div>
              <div>
                <div className="bg-orange-600 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-2">Get Insights</h3>
                <p className="text-slate-300">
                  Receive match scores, skill gaps, and personalized recommendations
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
