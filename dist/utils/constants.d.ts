/**
 * Federal Preemption Tracker - Constants & Configuration
 *
 * @author Jason Pellerin AI Solutionist
 */
export declare const FEDERAL_REGISTER_API = "https://www.federalregister.gov/api/v1";
export declare const COURTLISTENER_API = "https://www.courtlistener.com/api/rest/v4";
export declare const REGULATIONS_GOV_API = "https://api.regulations.gov/v4";
export declare const DOJ_PRESS_URL = "https://www.justice.gov/news";
export declare const WHITEHOUSE_BRIEFINGS_URL = "https://www.whitehouse.gov/briefing-room";
export declare const WHITEHOUSE_EO_URL = "https://www.whitehouse.gov/presidential-actions/executive-orders";
export declare const DEFAULT_KEYWORDS: string[];
export declare const EXECUTIVE_ORDER_KEYWORDS: string[];
export declare const COURT_CASE_KEYWORDS: string[];
export declare const RISK_WEIGHTS: {
    eventType: {
        executive_order: number;
        court_opinion: number;
        court_case: number;
        doj_action: number;
        doj_guidance: number;
        federal_rule_final: number;
        federal_rule_proposed: number;
        agency_guidance: number;
        congressional_action: number;
        preemption_challenge: number;
        enforcement_action: number;
    };
    authority: {
        executive_branch: number;
        doj: number;
        federal_courts: number;
        congress: number;
        ftc: number;
        eeoc: number;
        sec: number;
        cfpb: number;
        hhs: number;
        commerce: number;
        multiple: number;
    };
    basis: {
        express_preemption: number;
        supremacy_clause: number;
        field_preemption: number;
        conflict_preemption: number;
        commerce_clause: number;
        agency_exclusive: number;
        federal_funding_threat: number;
    };
    timeline: {
        immediate: number;
        near_term: number;
        medium_term: number;
        long_term: number;
        speculative: number;
    };
};
export declare const FEDERAL_COURTS: {
    scotus: {
        name: string;
        weight: number;
    };
    cadc: {
        name: string;
        weight: number;
    };
    ca1: {
        name: string;
        weight: number;
    };
    ca2: {
        name: string;
        weight: number;
    };
    ca3: {
        name: string;
        weight: number;
    };
    ca4: {
        name: string;
        weight: number;
    };
    ca5: {
        name: string;
        weight: number;
    };
    ca6: {
        name: string;
        weight: number;
    };
    ca7: {
        name: string;
        weight: number;
    };
    ca8: {
        name: string;
        weight: number;
    };
    ca9: {
        name: string;
        weight: number;
    };
    ca10: {
        name: string;
        weight: number;
    };
    ca11: {
        name: string;
        weight: number;
    };
    cafc: {
        name: string;
        weight: number;
    };
};
export declare const AI_REGULATORY_AGENCIES: {
    code: string;
    name: string;
    relevance: string;
}[];
export declare const PREEMPTION_PRECEDENTS: {
    case: string;
    citation: string;
    holding: string;
    relevance: string;
}[];
//# sourceMappingURL=constants.d.ts.map