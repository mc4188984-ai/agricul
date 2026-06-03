/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface InvestmentOpportunity {
  id: string;
  title: string;
  category: string;
  description: string;
  yieldRate: string;
  imageUrl: string;
  iconName: string;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  iconName: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  imageUrl: string;
}
