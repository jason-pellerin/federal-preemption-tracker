/**
 * Federal Register API Extractor
 *
 * Extracts Executive Orders, proposed rules, and final rules
 * related to AI regulation and preemption
 *
 * @author Jason Pellerin AI Solutionist
 */
import type { Input, ExtractionResult, ExecutiveOrder, FederalRegisterDocument } from '../utils/types.js';
/**
 * Extract Executive Orders related to AI
 */
export declare function extractExecutiveOrders(input: Input): Promise<ExtractionResult<ExecutiveOrder>>;
/**
 * Extract Federal Register documents (rules, proposed rules, notices)
 */
export declare function extractFederalRegisterDocs(input: Input): Promise<ExtractionResult<FederalRegisterDocument>>;
//# sourceMappingURL=federal-register.d.ts.map