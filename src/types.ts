/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: 'residential' | 'commercial';
  subtitle: string;
  description: string;
  area: string;
  location: string;
  year: string;
  imageUrl: string;
  features: string[];
}

export interface ConsultationRequest {
  id: string;
  clientName: string;
  contact: string;
  spaceType: 'residential' | 'commercial';
  areaSize: number;
  budgetRange: string;
  message: string;
  createdAt: string;
  status: 'unconfirmed' | 'estimating' | 'contracted' | 'completed';
}
