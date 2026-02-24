import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  content: string;
  company: string;
}

export interface DiagnosticResult {
  summary: string;
  recommendations: string[];
  riskLevel: 'Baixo' | 'Médio' | 'Alto' | 'Crítico';
}