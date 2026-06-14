/**
 * Web Sources Extractor
 *
 * Scrapes DOJ Press Releases and White House briefings
 * for AI regulation and preemption signals
 *
 * @author Jason Pellerin AI Solutionist
 */
import type { Input, ExtractionResult, PreemptionEvent } from '../utils/types.js';
export declare function extractDojActions(input: Input): Promise<ExtractionResult<PreemptionEvent>>;
export declare function extractWhiteHouseActions(input: Input): Promise<ExtractionResult<PreemptionEvent>>;
//# sourceMappingURL=web-sources.d.ts.map