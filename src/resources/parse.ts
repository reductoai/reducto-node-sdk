import { APIResource } from '../resource';
import * as Core from '../core';
import * as ClassifyAPI from './classify';
import * as Shared from './shared';

export class Parse extends APIResource {
  /**
   * Parse
   */
  run(body: ParseRunParams, options?: Core.RequestOptions): Core.APIPromise<ParseRunResponse> {
    return this._client.post('/parse', { body, ...options });
  }

  /**
   * Async Parse
   */
  runJob(body: ParseRunJobParams, options?: Core.RequestOptions): Core.APIPromise<Shared.AsyncParseResponse> {
    return this._client.post('/parse_async', { body, ...options });
  }
}

export interface AsyncConfigV3 {
  /**
   * JSON metadata included in webhook request body. Defaults to None.
   */
  metadata?: unknown;

  /**
   * If True, attempts to process the job with priority if the user has priority
   * processing budget available; by default, sync jobs are prioritized above async
   * jobs.
   */
  priority?: boolean;

  /**
   * The webhook configuration for the asynchronous processing.
   */
  webhook?: Shared.SvixWebhookConfig | Shared.DirectWebhookConfig | null;
}

export interface AsyncParseConfig {
  /**
   * For parse/split/extract pipelines, the URL of the document to be processed. You
   * can provide one of the following: 1. A publicly available URL 2. A presigned S3
   * URL 3. A reducto:// prefixed URL obtained from the /upload endpoint after
   * directly uploading a document 4. A jobid:// prefixed URL obtained from a
   * previous /parse invocation 5. A list of URLs (for multi-document pipelines, V3
   * API only)
   *
   *             For edit pipelines, this should be a string containing the edit instructions
   */
  input: string | Array<string> | Shared.Upload;

  /**
   * The configuration options for asynchronous processing (default synchronous).
   */
  async?: AsyncConfigV3;

  enhance?: Enhance;

  formatting?: Formatting;

  /**
   * Queue priority. 'batch' places the job in a lower-priority queue for non-urgent
   * bulk work. 'auto' (alias: 'standard') uses the default queue.
   */
  queue_priority?: 'auto' | 'batch' | 'standard';

  retrieval?: Retrieval;

  settings?: Settings;

  spreadsheet?: Spreadsheet;
}

export interface Enhance {
  /**
   * If True, run advanced chart extraction on figures classified as charts, without
   * requiring a figure-scoped agentic entry. Returns full structured series data
   * (chart_data) plus a reconstruction image re-drawn from that data. Higher
   * latency. Defaults to False.
   */
  advanced_chart_agent?: boolean;

  /**
   * Agentic uses vision language models to enhance the accuracy of the output of
   * different types of extraction. This will incur a cost and latency increase.
   */
  agentic?: Array<Shared.TableAgentic | Shared.FigureAgentic | Shared.TextAgentic>;

  /**
   * If True, use an advanced vision language model to improve reading order
   * accuracy, with a small increase in latency. Defaults to False.
   */
  intelligent_ordering?: boolean;

  /**
   * If True, summarize figures using a small vision language model. Defaults to
   * True.
   */
  summarize_figures?: boolean;
}

export interface Formatting {
  /**
   * If True, add page markers to the output. Defaults to False. Useful for
   * extracting data with page specific information.
   */
  add_page_markers?: boolean;

  /**
   * A list of formatting to include in the output.
   */
  include?: Array<
    'change_tracking' | 'highlight' | 'comments' | 'hyperlinks' | 'signatures' | 'ignore_watermarks'
  >;

  /**
   * A flag to indicate if consecutive tables with the same number of columns should
   * be merged. Defaults to False.
   */
  merge_tables?: boolean;

  /**
   * The mode to use for table output. Defaults to dynamic, which returns md for
   * simpler tables and html for more complex tables.
   */
  table_output_format?: 'html' | 'json' | 'md' | 'jsonbbox' | 'dynamic' | 'csv';
}

export interface Retrieval {
  chunking?: Shared.Chunking;

  /**
   * If True, use embedding optimized mode. Defaults to False.
   */
  embedding_optimized?: boolean;

  /**
   * A list of block types to filter out from 'content' and 'embed' fields. By
   * default, no blocks are filtered.
   */
  filter_blocks?: Array<
    | 'Header'
    | 'Footer'
    | 'Title'
    | 'Section Header'
    | 'Page Number'
    | 'List Item'
    | 'Figure'
    | 'Table'
    | 'Key Value'
    | 'Text'
    | 'Comment'
    | 'Signature'
  >;
}

export interface Settings {
  /**
   * With `model: 'r-1-mini'`, route pages that R-1 mini's router scores as hard
   * (charts, difficult handwriting, very complex tables) to `r-1`, and run the job
   * on `r-1` when the org is at its R-1 mini concurrency limit. Hosted only.
   * Defaults to False.
   */
  auto_route?: boolean;

  /**
   * Password to decrypt password-protected documents.
   */
  document_password?: string | null;

  /**
   * If True, embed OCR metadata into the returned PDF. Defaults to False.
   */
  embed_pdf_metadata?: boolean;

  /**
   * Render DPI used when rasterizing the source PDF before embedding the OCR text
   * layer (only applies when `embed_pdf_metadata` is True). Lower values produce
   * dramatically smaller output PDFs; higher values preserve more detail when zoomed
   * past 200%. Defaults to 200 (good for on-screen viewing); raise toward the source
   * scan DPI for crisper output. Min 50, max 250.
   */
  embed_pdf_metadata_dpi?: number;

  /**
   * If True, return properties embedded in the original document. Defaults to False.
   */
  extract_document_properties?: boolean;

  /**
   * The mode to use for text extraction from PDFs. OCR mode uses optical character
   * recognition only. Hybrid mode combines OCR with embedded PDF text for best
   * accuracy (default).
   */
  extraction_mode?: 'ocr' | 'hybrid';

  /**
   * Force the URL to be downloaded as a specific file extension (e.g. `.png`).
   */
  force_file_extension?: string | null;

  /**
   * Force the result to be returned in URL form.
   */
  force_url_result?: boolean;

  /**
   * Hybrid VPC request-scoped settings.
   */
  hybrid_vpc?: HybridVpcSettings;

  /**
   * The parse model used for the request. `r-1` is the stable flagship model,
   * updated about every 2 to 3 months. `r-1-mini` is a lower-cost R-1 model.
   * `r-1-latest` and `r-1-mini-latest` opt in to the newest R-1 checkpoints before
   * they promote to the stable models. `r-1-mini` and `r-1-mini-latest` do not
   * accept spreadsheets. `legacy` pins the previous parsing pipeline. Defaults to
   * `r-1`.
   */
  model?: 'r-1' | 'r-1-mini' | 'r-1-latest' | 'r-1-mini-latest' | 'legacy' | null;

  /**
   * Standard is our best multilingual OCR system. Legacy only supports germanic
   * languages and is available for backwards compatibility.
   */
  ocr_system?: 'standard' | 'legacy';

  /**
   * The page range to process (1-indexed). By default, the entire document is
   * processed. For spreadsheets, you can also provide a list of sheet names.
   */
  page_range?: ClassifyAPI.PageRange | Array<ClassifyAPI.PageRange> | Array<number> | Array<string> | null;

  /**
   * If True, persist the results indefinitely. Defaults to False.
   */
  persist_results?: boolean;

  /**
   * If True, return per-word citation boxes for each text block in
   * `extra.word_citations`: the word's `text`, its `char_start`/`char_end` span in
   * the block's `content`, and a `bbox` (null when the word cannot be located).
   * Table blocks also get `extra.cell_citations` with `text`, `row_idx`, `col_idx`
   * and `bbox` per non-empty cell. Requires the r-1 model. Not supported with
   * formatting.merge_tables. Defaults to False.
   */
  return_citations?: boolean;

  /**
   * Whether to return images for the specified block types. 'page' returns full page
   * images. By default, no images are returned.
   */
  return_images?: Array<'figure' | 'table' | 'page'>;

  /**
   * If True, return OCR data in the result. Defaults to False.
   */
  return_ocr_data?: boolean;

  /**
   * Per-tenant throttling for multi-tenant applications. Tag each request with your
   * tenant's id to bound how much of your account's concurrency a single tenant can
   * consume. Account-level throttles still apply.
   */
  tenant_throttling?: TenantThrottling | null;

  /**
   * The timeout for the job in seconds.
   */
  timeout?: number | null;
}

export interface HybridVpcSettings {
  /**
   * Named Hybrid VPC environment to use for this request. Only applies when your
   * organization has Hybrid VPC environments configured.
   */
  environment?: string | null;
}

export interface TenantThrottling {
  /**
   * Your identifier for the tenant (customer, workspace, organization) this request
   * belongs to. Used only for noisy-neighbor throttling inside your account.
   */
  tenant_id: string;

  /**
   * Maximum fraction of your account's concurrency ceiling this tenant may use,
   * between 0 (exclusive) and 1. Defaults to 0.5.
   */
  max_share?: number;
}

export interface Spreadsheet {
  /**
   * In a spreadsheet with different tables inside, we enable splitting up the tables
   * by default. Accurate mode applies more powerful models for superior accuracy, at
   * 5× the default per-cell rate. Disabling will register as one large table.
   */
  clustering?: 'accurate' | 'fast' | 'disabled';

  /**
   * Whether to exclude hidden sheets, rows, or columns in the output.
   */
  exclude?: Array<'hidden_sheets' | 'hidden_rows' | 'hidden_cols' | 'styling' | 'spreadsheet_images'>;

  /**
   * Maximum total non-empty cells allowed across all sheets. If exceeded, the
   * request is rejected with a 422 error. Set to null to disable the limit. Defaults
   * to null.
   */
  max_cell_count?: number | null;

  /**
   * Whether to include cell color, formula, and dropdown information in the output.
   */
  include?: Array<'cell_colors' | 'formula' | 'dropdowns'>;

  split_large_tables?: Shared.SplitLargeTables;
}

export type ParseRunResponse = Shared.ParseResponse | Shared.AsyncParseResponse;

export type ParseRunParams = ParseRunParams.SyncParseConfig | ParseRunParams.AsyncParseConfig;

export declare namespace ParseRunParams {
  export interface SyncParseConfig {
    /**
     * For parse/split/extract pipelines, the URL of the document to be processed. You
     * can provide one of the following: 1. A publicly available URL 2. A presigned S3
     * URL 3. A reducto:// prefixed URL obtained from the /upload endpoint after
     * directly uploading a document 4. A jobid:// prefixed URL obtained from a
     * previous /parse invocation 5. A list of URLs (for multi-document pipelines, V3
     * API only)
     *
     *             For edit pipelines, this should be a string containing the edit instructions
     */
    input: string | Array<string> | Shared.Upload;

    enhance?: Enhance;

    formatting?: Formatting;

    retrieval?: Retrieval;

    settings?: Settings;

    spreadsheet?: Spreadsheet;
  }

  export interface AsyncParseConfig {
    /**
     * For parse/split/extract pipelines, the URL of the document to be processed. You
     * can provide one of the following: 1. A publicly available URL 2. A presigned S3
     * URL 3. A reducto:// prefixed URL obtained from the /upload endpoint after
     * directly uploading a document 4. A jobid:// prefixed URL obtained from a
     * previous /parse invocation 5. A list of URLs (for multi-document pipelines, V3
     * API only)
     *
     *             For edit pipelines, this should be a string containing the edit instructions
     */
    input: string | Array<string> | Shared.Upload;

    /**
     * The configuration options for asynchronous processing (default synchronous).
     */
    async?: AsyncConfigV3;

    enhance?: Enhance;

    formatting?: Formatting;

    /**
     * Queue priority. 'batch' places the job in a lower-priority queue for
     * non-urgent bulk work. 'auto' (alias: 'standard') uses the default queue.
     */
    queue_priority?: 'auto' | 'batch' | 'standard';

    retrieval?: Retrieval;

    settings?: Settings;

    spreadsheet?: Spreadsheet;
  }
}

export interface ParseRunJobParams {
  /**
   * For parse/split/extract pipelines, the URL of the document to be processed. You
   * can provide one of the following: 1. A publicly available URL 2. A presigned S3
   * URL 3. A reducto:// prefixed URL obtained from the /upload endpoint after
   * directly uploading a document 4. A jobid:// prefixed URL obtained from a
   * previous /parse invocation 5. A list of URLs (for multi-document pipelines, V3
   * API only)
   *
   *             For edit pipelines, this should be a string containing the edit instructions
   */
  input: string | Array<string> | Shared.Upload;

  /**
   * The configuration options for asynchronous processing (default synchronous).
   */
  async?: AsyncConfigV3;

  enhance?: Enhance;

  formatting?: Formatting;

  /**
   * Queue priority. 'batch' places the job in a lower-priority queue for non-urgent
   * bulk work. 'auto' (alias: 'standard') uses the default queue.
   */
  queue_priority?: 'auto' | 'batch' | 'standard';

  retrieval?: Retrieval;

  settings?: Settings;

  spreadsheet?: Spreadsheet;
}

export declare namespace Parse {
  export {
    type AsyncConfigV3 as AsyncConfigV3,
    type AsyncParseConfig as AsyncParseConfig,
    type Enhance as Enhance,
    type Formatting as Formatting,
    type HybridVpcSettings as HybridVpcSettings,
    type Retrieval as Retrieval,
    type TenantThrottling as TenantThrottling,
    type Settings as Settings,
    type Spreadsheet as Spreadsheet,
    type ParseRunResponse as ParseRunResponse,
    type ParseRunParams as ParseRunParams,
    type ParseRunJobParams as ParseRunJobParams,
  };
}
