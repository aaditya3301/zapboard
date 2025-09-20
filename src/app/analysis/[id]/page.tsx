"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { use } from "react";

// Mock analysis data - in a real app this would come from your API
const MOCK_ANALYSIS = {
  id: "analysis-123456",
  status: "completed",
  fileName: "project_v2.zip",
  uploadedAt: "2025-05-14T15:30:00Z",
  boardSpecs: {
    layers: 4,
    width: 80, // mm
    height: 60, // mm
    thickness: 1.6, // mm
  },
  issues: [
    {
      type: "warning",
      description: "Trace spacing below recommended minimum in top layer",
      location: "Top layer, coordinates X:45.2, Y:32.8",
      recommendation: "Increase trace spacing to at least 0.2mm"
    },
    {
      type: "error",
      description: "Missing drill file",
      location: "N/A",
      recommendation: "Upload complete Gerber package including drill files"
    },
    {
      type: "info",
      description: "Board outline has sharp corners",
      location: "Board edge, multiple locations",
      recommendation: "Consider adding corner radius for improved durability"
    }
  ],
  visualPreview: "/previeww.jpg"
};

type IssueType = "error" | "warning" | "info";

interface Issue {
  type: IssueType;
  description: string;
  location: string;
  recommendation: string;
}

const IssueIcon = ({ type }: { type: IssueType }) => {
  switch (type) {
    case "error":
      return (
        <div className="shrink-0 bg-red-100 dark:bg-red-900/30 p-2 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      );
    case "warning":
      return (
        <div className="shrink-0 bg-amber-100 dark:bg-amber-900/30 p-2 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
      );
    case "info":
      return (
        <div className="shrink-0 bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      );
  }
};

export default function AnalysisPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [analysis, setAnalysis] = useState<typeof MOCK_ANALYSIS | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'issues' | 'specs'>('issues');
  const [animateIn, setAnimateIn] = useState(false);

  // Simulate loading analysis data from API
  useEffect(() => {
    // In a real app, fetch from your API: `/api/analysis/${resolvedParams.id}`
    const fetchData = async () => {
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));
        setAnalysis(MOCK_ANALYSIS);
        setLoading(false);
        
        // Trigger animations after a small delay
        setTimeout(() => setAnimateIn(true), 100);
      } catch (error) {
        console.error("Failed to fetch analysis:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, [resolvedParams.id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-28 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-5xl mx-auto py-12">
          <div className="flex flex-col items-center justify-center space-y-6">
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 rounded-full border-4 border-blue-600 opacity-25"></div>
              <div className="absolute inset-0 rounded-full border-t-4 border-blue-600 animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
            </div>
            <div>
              <p className="text-lg font-medium text-gray-900 dark:text-white">Analyzing PCB Design</p>
              <p className="text-gray-500 dark:text-gray-400 text-center mt-1">Our AI is examining your design for manufacturability issues...</p>
            </div>
            
            <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-blue-400 to-blue-600 animate-pulse"></div>
              <div className="p-4">
                <div className="animate-pulse flex space-x-4">
                  <div className="rounded-full bg-gray-200 dark:bg-gray-700 h-10 w-10"></div>
                  <div className="flex-1 space-y-4">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen pt-28 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-5xl mx-auto py-12">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 text-center border border-red-100 dark:border-red-900/30">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Analysis Not Found</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto">
              We couldn't find the analysis you're looking for. It may have been deleted or the ID is incorrect.
            </p>
            <div className="flex justify-center space-x-4">
              <Link href="/" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">
                Go Home
              </Link>
              <Link href="/dashboard" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                Return to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const issuesByType = {
    error: analysis.issues.filter(issue => issue.type === 'error'),
    warning: analysis.issues.filter(issue => issue.type === 'warning'),
    info: analysis.issues.filter(issue => issue.type === 'info')
  };

  // Format date in a readable format
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };
  
  // Badge component for issue counts
  const IssueBadge = ({ count, type }: { count: number; type: IssueType }) => {
    const bgColor = 
      type === 'error' ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300' :
      type === 'warning' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300' :
      'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300';
    
    const dotColor = 
      type === 'error' ? 'bg-red-500' :
      type === 'warning' ? 'bg-amber-500' :
      'bg-blue-500';
    
    return (
      <div className={`flex items-center px-3 py-1 rounded-full ${bgColor}`}>
        <span className={`w-2 h-2 rounded-full ${dotColor} mr-2`}></span>
        <span className="text-sm font-medium">{count} {type === 'error' ? 'Errors' : type === 'warning' ? 'Warnings' : 'Info'}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-28 px-4 pb-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className={`max-w-5xl mx-auto transition-opacity duration-500 ${animateIn ? 'opacity-100' : 'opacity-0'}`}>
        {/* Breadcrumb */}
        <nav className="text-sm font-medium mb-6">
          <ol className="list-none p-0 inline-flex items-center bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-sm">
            <li className="flex items-center">
              <Link href="/dashboard" className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Dashboard
              </Link>
              <svg className="h-4 w-4 text-gray-400 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="text-gray-900 dark:text-gray-100">Analysis Results</li>
          </ol>
        </nav>

        {/* Header Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden mb-8 border border-blue-50 dark:border-blue-900/20 transform transition-all duration-300 hover:shadow-lg">
          <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-600"></div>
          <div className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex items-start">
                <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    AI Analysis Results
                  </h1>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-medium text-gray-900 dark:text-gray-200">{analysis.fileName}</span> • {formatDate(analysis.uploadedAt)}
                    </span>
                    
                    <div className="flex space-x-2">
                      {issuesByType.error.length > 0 && (
                        <IssueBadge count={issuesByType.error.length} type="error" />
                      )}
                      {issuesByType.warning.length > 0 && (
                        <IssueBadge count={issuesByType.warning.length} type="warning" />
                      )}
                      {issuesByType.info.length > 0 && (
                        <IssueBadge count={issuesByType.info.length} type="info" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              <Link 
                href={`/quote/${resolvedParams.id}`}
                className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 hover:translate-y-[-1px]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                </svg>
                Get Manufacturing Quote
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* PCB Visualization */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transform transition-all duration-300 hover:shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-700 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                  Board Preview
                </h2>
              </div>
              <div className="p-4">
                <div className="aspect-square relative bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden group">
                  <Image 
                    src={analysis.visualPreview}
                    alt="PCB Preview"
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <button className="bg-white/90 text-gray-900 px-4 py-2 rounded-full text-sm font-medium shadow-lg hover:bg-white transition-colors">
                      View Full Resolution
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Board Specs Summary */}
            <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transform transition-all duration-300 hover:shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-700 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                  Board Specifications
                </h2>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg text-center">
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Layers</div>
                    <div className="text-xl font-semibold text-gray-900 dark:text-white">{analysis.boardSpecs.layers}</div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg text-center">
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Thickness</div>
                    <div className="text-xl font-semibold text-gray-900 dark:text-white">{analysis.boardSpecs.thickness} mm</div>
                  </div>
                  <div className="col-span-2 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg text-center">
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Dimensions</div>
                    <div className="text-xl font-semibold text-gray-900 dark:text-white">
                      {analysis.boardSpecs.width} × {analysis.boardSpecs.height} mm
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-center">
                  <button 
                    onClick={() => setActiveTab('specs')}
                    className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:text-blue-800 dark:hover:text-blue-300 transition-colors flex items-center"
                  >
                    View Detailed Specs
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Analysis Results */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transform transition-all duration-300 hover:shadow-lg border border-gray-100 dark:border-gray-700">
              {/* Tab Navigation */}
              <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="flex -mb-px">
                  <button
                    onClick={() => setActiveTab('issues')}
                    className={`py-4 px-6 text-center border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'issues'
                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200'
                    }`}
                  >
                    Issues ({analysis.issues.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`py-4 px-6 text-center border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'specs'
                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200'
                    }`}
                  >
                    Detailed Specifications
                  </button>
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'issues' ? (
                  <div className="space-y-5">
                    {analysis.issues.length > 0 ? (
                      <>
                        {/* Filter buttons */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          <button className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                            All ({analysis.issues.length})
                          </button>
                          {issuesByType.error.length > 0 && (
                            <button className="px-3 py-1 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300 rounded-full text-sm font-medium hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">
                              Errors ({issuesByType.error.length})
                            </button>
                          )}
                          {issuesByType.warning.length > 0 && (
                            <button className="px-3 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-300 rounded-full text-sm font-medium hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors">
                              Warnings ({issuesByType.warning.length})
                            </button>
                          )}
                          {issuesByType.info.length > 0 && (
                            <button className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors">
                              Info ({issuesByType.info.length})
                            </button>
                          )}
                        </div>
                        
                        {analysis.issues.map((issue, index) => (
                          <div 
                            key={index}
                            className={`p-4 rounded-lg border ${
                              issue.type === 'error' ? 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800' :
                              issue.type === 'warning' ? 'bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800' :
                              'bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800'
                            } transform transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]`}
                          >
                            <div className="flex">
                              <IssueIcon type={issue.type as IssueType} />
                              <div className="ml-4 flex-1">
                                <div className="flex flex-col sm:flex-row sm:justify-between">
                                  <h4 className={`font-medium text-lg ${
                                    issue.type === 'error' ? 'text-red-800 dark:text-red-400' :
                                    issue.type === 'warning' ? 'text-amber-800 dark:text-amber-400' :
                                    'text-blue-800 dark:text-blue-400'
                                  }`}>
                                    {issue.description}
                                  </h4>
                                  <span className={`text-xs font-medium px-2 py-1 rounded-full self-start sm:self-center mt-1 sm:mt-0 ${
                                    issue.type === 'error' ? 'bg-red-200 dark:bg-red-900/40 text-red-800 dark:text-red-300' :
                                    issue.type === 'warning' ? 'bg-amber-200 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300' :
                                    'bg-blue-200 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300'
                                  }`}>
                                    {issue.type.toUpperCase()}
                                  </span>
                                </div>
                                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                                  <div className="bg-white dark:bg-gray-800 bg-opacity-70 rounded-md p-3">
                                    <p className="text-sm text-gray-700 dark:text-gray-300">
                                      <span className="font-medium text-gray-900 dark:text-white">Location:</span> {issue.location}
                                    </p>
                                  </div>
                                  <div className="bg-white dark:bg-gray-800 bg-opacity-70 rounded-md p-3">
                                    <p className="text-sm text-gray-700 dark:text-gray-300">
                                      <span className="font-medium text-gray-900 dark:text-white">Recommendation:</span> {issue.recommendation}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </>
                    ) : (
                      <div className="text-center py-16 bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-100 dark:border-green-900/30">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <h3 className="text-xl font-bold text-green-800 dark:text-green-300 mb-2">No Issues Found!</h3>
                        <p className="text-green-700 dark:text-green-400 max-w-md mx-auto">
                          Your PCB design looks excellent and is ready for manufacturing without any concerns.
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2h2a1 1 0 100-2H9z" clipRule="evenodd" />
                        </svg>
                        Board Details
                      </h3>
                      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                            <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Board Type</div>
                            <div className="text-gray-900 dark:text-gray-200 font-medium">Standard FR-4</div>
                          </div>
                          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                            <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Copper Weight</div>
                            <div className="text-gray-900 dark:text-gray-200 font-medium">1 oz</div>
                          </div>
                          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                            <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Solder Mask</div>
                            <div className="text-gray-900 dark:text-gray-200 font-medium">Green</div>
                          </div>
                          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                            <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Silkscreen</div>
                            <div className="text-gray-900 dark:text-gray-200 font-medium">White</div>
                          </div>
                          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                            <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Surface Finish</div>
                            <div className="text-gray-900 dark:text-gray-200 font-medium">HASL lead-free</div>
                          </div>
                          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                            <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Min Trace/Space</div>
                            <div className="text-gray-900 dark:text-gray-200 font-medium">6/6 mil</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Manufacturing Compatibility
                      </h3>
                      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6">
                        <div className="space-y-4">
                          <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                            <div className="flex items-center">
                              <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-full mr-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                              </div>
                              <span className="font-medium text-gray-900 dark:text-white">Standard Process</span>
                            </div>
                            <span className="text-green-600 dark:text-green-400 flex items-center font-medium">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              Compatible
                            </span>
                          </div>
                          <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                            <div className="flex items-center">
                              <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full mr-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                              </div>
                              <span className="font-medium text-gray-900 dark:text-white">Expedited Process</span>
                            </div>
                            <span className="text-green-600 dark:text-green-400 flex items-center font-medium">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              Compatible
                            </span>
                          </div>
                          <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                            <div className="flex items-center">
                              <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-full mr-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                              </div>
                              <span className="font-medium text-gray-900 dark:text-white">Advanced Process</span>
                            </div>
                            <span className="text-amber-600 dark:text-amber-400 flex items-center font-medium">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                              </svg>
                              Requires Review
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row justify-between gap-4">
              <Link 
                href="/dashboard" 
                className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-medium rounded-lg text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                Back to Dashboard
              </Link>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-medium rounded-lg text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none transition-all duration-200 hover:shadow">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Download Analysis Report
                </button>
                <Link 
                  href={`/upload?reupload=${resolvedParams.id}`}
                  className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Upload Fixed Design
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}