/**
 * Federal Preemption Risk & Litigation Tracker - Type Definitions
 *
 * 🦉 The Compliance Sentinel AI Agents Trust
 *
 * @author Jason Pellerin AI Solutionist
 * @see https://jasonpellerin.com
 */
import { z } from 'zod';
// ═══════════════════════════════════════════════════════════════════════════
// Input Schema Validation
// ═══════════════════════════════════════════════════════════════════════════
export const InputSchema = z.object({
    searchMode: z.enum([
        'comprehensive',
        'courtCases',
        'executiveOrders',
        'dojActions',
        'federalRegister',
        'stateConflicts',
        'riskAssessment'
    ]).default('comprehensive'),
    targetStates: z.array(z.enum(['CO', 'CA', 'CT', 'IL', 'TX', 'NY', 'VA', 'WA', 'ALL'])).default(['CO', 'CA']),
    keywords: z.string().default(''),
    dateRangeStart: z.string().optional(),
    dateRangeEnd: z.string().optional(),
    courtTypes: z.array(z.enum(['scotus', 'circuit', 'district', 'all'])).default(['scotus', 'circuit']),
    includeProposedRules: z.boolean().default(true),
    includeFinalRules: z.boolean().default(true),
    includeExecutiveOrders: z.boolean().default(true),
    riskScoreThreshold: z.number().min(0).max(100).default(25),
    maxResults: z.number().min(10).max(500).default(100),
    outputFormat: z.enum(['detailed', 'summary', 'agent_optimized', 'compliance_report']).default('agent_optimized'),
    courtListenerApiToken: z.string().optional(),
    webhookUrl: z.string().url().optional(),
    proxyConfiguration: z.object({
        useApifyProxy: z.boolean().optional(),
        apifyProxyGroups: z.array(z.string()).optional(),
        proxyUrls: z.array(z.string()).optional(),
    }).optional(),
});
export const STATE_AI_REGULATIONS = [
    {
        state: 'CO',
        stateName: 'Colorado',
        billNumber: 'SB 24-205',
        title: 'Colorado AI Act (CAIA)',
        effectiveDate: '2026-06-30',
        status: 'enacted',
        keyProvisions: [
            'Reasonable care duty for high-risk AI deployers',
            'Annual impact assessments required',
            'Algorithmic discrimination prohibition',
            'Consumer notification and appeal rights',
            'Three-year record retention',
            '$20,000 per violation penalty'
        ],
        preemptionRiskFactors: [
            'Disparate impact standard conflicts with federal approach',
            'Private right of action vs federal enforcement-only model',
            'Broader definition of "high-risk AI" than federal proposals'
        ],
        federalConflictPoints: [
            'Executive Order 14281 - Removing Barriers to AI Leadership',
            'FTC authority over AI consumer protection',
            'Commerce Clause - burden on interstate commerce'
        ]
    },
    {
        state: 'CA',
        stateName: 'California',
        billNumber: 'SB 1047',
        title: 'Safe and Secure Innovation for Frontier AI Models Act',
        effectiveDate: '2025-01-01',
        status: 'enacted',
        keyProvisions: [
            'Safety evaluations for frontier AI models',
            'Kill switch requirements',
            'Whistleblower protections',
            'Mandatory incident reporting'
        ],
        preemptionRiskFactors: [
            'Federal government may claim exclusive AI safety jurisdiction',
            'National security implications of state AI restrictions',
            'Conflict with federal R&D incentives'
        ],
        federalConflictPoints: [
            'Commerce Department AI safety framework',
            'NIST AI Risk Management Framework',
            'Defense production considerations'
        ]
    },
    {
        state: 'CT',
        stateName: 'Connecticut',
        billNumber: 'SB 2',
        title: 'Act Concerning Artificial Intelligence',
        effectiveDate: '2026-07-01',
        status: 'enacted',
        keyProvisions: [
            'High-risk AI system governance',
            'Impact assessment requirements',
            'Consumer disclosure obligations'
        ],
        preemptionRiskFactors: [
            'Similar to Colorado - faces same federal friction',
            'May be cited as evidence of state "patchwork"'
        ],
        federalConflictPoints: [
            'Federal uniformity arguments',
            'Interstate commerce burden'
        ]
    },
    {
        state: 'IL',
        stateName: 'Illinois',
        billNumber: 'HB 3773',
        title: 'Illinois AI Video Interview Act Extension',
        effectiveDate: '2020-01-01',
        status: 'enacted',
        keyProvisions: [
            'AI in employment decisions disclosure',
            'Video interview AI consent requirements'
        ],
        preemptionRiskFactors: [
            'EEOC guidance may supersede state requirements',
            'DOL wage and hour preemption'
        ],
        federalConflictPoints: [
            'Title VII enforcement framework',
            'EEOC AI hiring guidance'
        ]
    }
];
//# sourceMappingURL=types.js.map