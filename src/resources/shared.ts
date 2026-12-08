import * as Shared from './shared';
import * as ClassifyAPI from './classify';
import * as EditAPI from './edit';
import * as ExtractAPI from './extract';
import * as SplitAPI from './split';

export interface AdvancedCitationsConfig {
  /**
   * If True, enable numeric citation confidence scores. Defaults to False.
   */
  numerical_confidence?: boolean;
}

export interface AdvancedProcessingOptions {
  /**
   * If True, add page markers to the output (e.g. [[PAGE 1 BEGINS HERE]] and
   * [[PAGE 1 ENDS HERE]] added as blocks to the content). Defaults to False.
   */
  add_page_markers?: boolean;

  /**
   * A flag to indicate if the hierarchy of the document should be continued from
   * chunk to chunk.
   */
  continue_hierarchy?: boolean;

  /**
   * Password to decrypt password-protected documents.
   */
  document_password?: string;

  /**
   * Enables model-based detection of underlines and strikethroughs, adding <u>/<s>
   * tags to OCR text. Works with any extraction mode. Defaults to False.
   */
  enable_change_tracking?: boolean;

  /**
   * If True, enable highlight detection. Highlighted text will be surrounded by
   * <mark> tags in the output. Defaults to False.
   */
  enable_highlight_detection?: boolean;

  /**
   * Skip hidden rows and cols in Excel files. Defaults to False.
   */
  exclude_hidden_rows_cols?: boolean;

  /**
   * Skip hidden sheets in Excel files. Defaults to False.
   */
  exclude_hidden_sheets?: boolean;

  /**
   * If True, filter out line numbers from the output. Defaults to False.
   */
  filter_line_numbers?: boolean;

  /**
   * Force the URL to be downloaded as a specific file extension (e.g. .png).
   */
  force_file_extension?: string;

  /**
   * If True, ignore and remove watermarks from OCR output. Defaults to False.
   */
  ignore_watermarks?: boolean;

  /**
   * If True, preserve Excel cell colours in the extracted spreadsheet text using
   * LaTeX colour commands.
   */
  include_color_information?: boolean;

  /**
   * If True, include dropdown options and the selected value when rendering
   * spreadsheet cells.
   */
  include_dropdown_information?: boolean;

  /**
   * If True, preserve formula information in spreadsheet cells by wrapping text with
   * LaTeX formula commands during parsing.
   */
  include_formula_information?: boolean;

  /**
   * If line breaks should be preserved in the text.
   */
  keep_line_breaks?: boolean;

  /**
   * The configuration options for large table chunking (currently only supported on
   * spreadsheet and CSV files).
   */
  large_table_chunking?: LargeTableChunkingConfig;

  /**
   * A flag to indicate if consecutive tables with the same number of columns should
   * be merged across breaks and spaces.
   */
  merge_tables?: boolean;

  /**
   * The OCR system to use. Highres is recommended for documents with English
   * characters. Legacy uses an alternative OCR backend.
   */
  ocr_system?: 'highres' | 'multilingual' | 'combined' | 'reducto' | 'legacy' | 'reducto-v2';

  /**
   * The page range to process (1-indexed). By default, the entire document is
   * processed. For spreadsheets, you can also provide a list of sheet names.
   */
  page_range?: ClassifyAPI.PageRange | Array<ClassifyAPI.PageRange> | Array<number> | Array<string>;

  /**
   * If True, persist the results indefinitely. Defaults to False.
   */
  persist_results?: boolean;

  /**
   * If True, pull in PDF comments from the document. Defaults to False.
   */
  read_comments?: boolean;

  /**
   * If True, remove text formatting from the output (e.g. hyphens for list items).
   * Defaults to False.
   */
  remove_text_formatting?: boolean;

  /**
   * If True, return OCR data in the result. Defaults to False.
   */
  return_ocr_data?: boolean;

  /**
   * In a spreadsheet with different tables inside, we enable splitting up the tables
   * by default. Intelligent mode applies more powerful models for superior accuracy,
   * at 5× the default per-cell rate. Disabling will register as one large table.
   */
  spreadsheet_table_clustering?: 'default' | 'disabled' | 'intelligent';

  /**
   * The mode to use for table output. Dynamic returns md for simpler tables and html
   * for more complex tables.
   */
  table_output_format?: 'html' | 'json' | 'md' | 'jsonbbox' | 'dynamic' | 'ai_json' | 'csv';
}

export interface ArrayExtractConfig {
  /**
   * Array extraction allows you to extract long lists of information from lengthy
   * documents. It makes parallel calls on overlapping sections of the document.
   */
  enabled?: boolean;

  /**
   * The array extraction version to use.
   */
  mode?: 'auto' | 'legacy' | 'streaming' | 'no_overlap';

  /**
   * Length of each segment, in pages, for parallel calls with array extraction.
   */
  pages_per_segment?: number;

  /**
   * Number of items to extract in each stream call. Lower numbers will increase
   * quality but be much slower. 50 works well for most documents with tables.
   */
  streaming_extract_item_density?: number;
}

export interface AsyncClassifyResponse {
  job_id: string;
}

export interface AsyncEditResponse {
  job_id: string;
}

export interface AsyncExtractResponse {
  job_id: string;
}

export interface AsyncParseResponse {
  job_id: string;
}

export interface AsyncPipelineResponse {
  job_id: string;
}

export interface AsyncSplitResponse {
  job_id: string;
}

export interface BaseProcessingOptions {
  /**
   * The configuration options for chunking. Chunking is commonly used for RAG
   * usecases.
   */
  chunking?: ChunkingConfig;

  /**
   * The mode to use for extraction. Metadata/hybrid are only recommended with high
   * quality metadata embeddings.
   */
  extraction_mode?: 'ocr' | 'metadata' | 'hybrid';

  /**
   * The configuration options for figure summarization.
   */
  figure_summary?: FigureSummaryConfig;

  /**
   * A list of block types to filter from chunk content. Pass blocks to filter them
   * from content. By default, no blocks are filtered.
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

  /**
   * Force the result to be returned in URL form (by default only used for very large
   * responses).
   */
  force_url_result?: boolean;

  /**
   * The mode to use for OCR. Agentic mode adds an extra pass, correcting any
   * table/text mistakes at a small cost.
   */
  ocr_mode?: 'standard' | 'agentic';

  /**
   * The configuration options for table summarization.
   */
  table_summary?: TableSummaryConfig;
}

export interface ChartResponse {
  job_id: string;

  response_type: 'chart';

  result: ChartResponse.Result;

  duration?: number | null;

  usage?: ChartResponse.Usage;
}

export namespace ChartResponse {
  export interface Result {
    chart_data: { [key: string]: unknown };

    reconstruction_url: string;

    summary: string;

    verified: boolean;
  }

  export interface Usage {
    credits?: number;

    num_charts?: 1;
  }
}

export interface Chunking {
  /**
   * Choose how to partition chunks. Variable mode chunks by character length and
   * visual context. Section mode chunks by section headers. Page mode chunks
   * according to pages. Page sections mode chunks first by page, then by sections
   * within each page. Disabled returns one single chunk.
   */
  chunk_mode?: 'variable' | 'section' | 'page' | 'disabled' | 'block' | 'page_sections';

  /**
   * Number of characters of overlap to include from adjacent chunks. Defaults to 0.
   */
  chunk_overlap?: number;

  /**
   * The approximate size of chunks (in characters) that the document will be split
   * into. Defaults to null, in which case the chunk size is variable between 250 -
   * 1500 characters.
   */
  chunk_size?: number | null;
}

export interface ChunkingConfig {
  /**
   * Choose how to partition chunks. Variable mode chunks by character length and
   * visual context. Section mode chunks by section headers. Page mode chunks
   * according to pages. Page sections mode chunks first by page, then by sections
   * within each page. Disabled returns one single chunk.
   */
  chunk_mode?: 'variable' | 'section' | 'page' | 'block' | 'disabled' | 'page_sections';

  /**
   * Number of characters of overlap to include from adjacent chunks. Defaults to 0.
   */
  chunk_overlap?: number;

  /**
   * The approximate size of chunks (in characters) that the document will be split
   * into. Defaults to None, in which case the chunk size is variable between 250 -
   * 1500 characters.
   */
  chunk_size?: number;
}

/**
 * Response from classify job - returned when polling /job/{job_id}
 */
export interface ClassifyResponse {
  job_id: string;

  response_type: 'classify';

  result: ClassifyResponse.Result | URLResult;

  /**
   * The duration of the classify request in seconds.
   */
  duration?: number | null;

  /**
   * Additional metadata for the classify response. Contains `grouping` when the
   * request set `category_groups`. Omitted when empty.
   */
  extra_metadata?: { [key: string]: string };

  /**
   * Overall confidence breakdown for classification response.
   */
  response_confidence?: ClassifyResponse.ResponseConfidence | null;

  usage?: ClassifyUsage | null;
}

export namespace ClassifyResponse {
  export interface Result {
    category: string;
  }

  /**
   * Overall confidence breakdown for classification response.
   */
  export interface ResponseConfidence {
    categories: Array<ResponseConfidence.Category>;
  }

  export namespace ResponseConfidence {
    /**
     * Confidence result for a category.
     */
    export interface Category {
      category: string;

      confidence: number;

      criteria_confidence: Array<Category.CriteriaConfidence>;
    }

    export namespace Category {
      /**
       * Confidence result for a single criterion.
       */
      export interface CriteriaConfidence {
        confidence: 'high' | 'low';

        criterion: string;
      }
    }
  }
}

export interface ClassifyUsage {
  num_categories: number;

  num_pages: number;

  credits?: number | null;

  /**
   * Raw usage quantities. Only set for accounts on the new pricing model; credit
   * fields are omitted for those accounts.
   */
  usage_breakdown?: ClassifyUsageBreakdown | null;
}

export interface ClassifyUsageBreakdown {
  classify_model: 'Classify' | 'Deep Classify';

  classify_pages?: number;
}

export interface DirectWebhookConfig {
  url: string;

  mode?: 'direct';
}

export interface DocumentProperties {
  /**
   * The document author.
   */
  author?: string | null;

  /**
   * The document creation time as a timezone-aware datetime. Dates without an offset
   * are interpreted as UTC.
   */
  created_at?: string | null;

  /**
   * The application or tool that authored the document.
   */
  creator?: string | null;

  /**
   * Keywords embedded in the document.
   */
  keywords?: string | null;

  /**
   * The user who last modified the document.
   */
  last_modified_by?: string | null;

  /**
   * The document modification time as a timezone-aware datetime. Dates without an
   * offset are interpreted as UTC.
   */
  modified_at?: string | null;

  /**
   * The application or library that produced the document.
   */
  producer?: string | null;

  /**
   * The document subject.
   */
  subject?: string | null;

  /**
   * The document title.
   */
  title?: string | null;
}

export interface EditResponse {
  /**
   * Presigned URL to download the edited document.
   */
  document_url: string;

  response_type: 'edit';

  /**
   * The unique identifier for the edit job.
   */
  job_id?: string | null;

  /**
   * Form schema for PDF forms. List of widgets with their types, descriptions, and
   * bounding boxes.
   */
  form_schema?: Array<EditAPI.EditWidget> | null;

  /**
   * Usage information for the edit operation, including number of pages and credits
   * charged.
   */
  usage?: SplitAPI.ParseUsage | null;

  /**
   * Warnings about the edit, for example when no form fields were filled.
   */
  warnings?: Array<string> | null;
}

export interface EnrichConfig {
  /**
   * If enabled, a large language/vision model will be used to postprocess the
   * extracted content. Note: enabling enrich requires tables be outputted in
   * markdown format. Defaults to False.
   */
  enabled?: boolean;

  /**
   * The mode to use for enrichment. Defaults to standard
   */
  mode?: 'standard' | 'page' | 'table';

  /**
   * Add information to the prompt for enrichment.
   */
  prompt?: string;
}

export interface ErrorDetail {
  code: number;

  message: string;

  name:
    | 'TIMEOUT'
    | 'CAPACITY_TIMEOUT'
    | 'CUSTOMER_TIMEOUT'
    | 'INTERNAL_ERROR'
    | 'SERVICE_UNAVAILABLE'
    | 'GPU_ALLOCATION_ERROR'
    | 'GPU_POOL_SATURATED'
    | 'BATCH_QUEUE_FULL'
    | 'QUEUE_FULL'
    | 'JOB_STATE_ERROR'
    | 'DOCUMENT_CORRUPT'
    | 'DOCUMENT_EMPTY'
    | 'DOCUMENT_UNSUPPORTED'
    | 'DOCUMENT_TOO_LARGE'
    | 'OFFICE_CONVERSION_TOO_LARGE'
    | 'IMAGE_TOO_LARGE'
    | 'IMAGE_TOO_SMALL'
    | 'IMAGE_INVALID_ASPECT_RATIO'
    | 'DOCUMENT_PASSWORD_PROTECTED'
    | 'FORM_FILL_FAILED'
    | 'INTERNAL_INVARIANT_VIOLATION'
    | 'GPU_UNAVAILABLE'
    | 'CONTEXT_WINDOW_EXCEEDED'
    | 'OUTPUT_LIMIT_EXCEEDED'
    | 'PROCESSING_FAILED'
    | 'INFERENCE_METHOD_UNSUPPORTED'
    | 'SUBPROCESS_CRASHED'
    | 'BATCH_ORPHANED'
    | 'OVERSIZED_RESULT'
    | 'LLM_OUTPUT_PARSE_FAILED'
    | 'LLM_PROVIDER_ERROR'
    | 'INVALID_CONFIG'
    | 'INVALID_SCHEMA'
    | 'AUTH_ERROR'
    | 'NOT_APPLICABLE'
    | 'REGION_UNAVAILABLE'
    | 'NOT_FOUND'
    | 'JOB_DELETION_IN_PROGRESS'
    | 'JOB_DELETED'
    | 'JOB_NOT_COMPLETE'
    | 'JOB_CANCELLED'
    | 'RATE_LIMIT'
    | 'CELL_COUNT_EXCEEDED'
    | 'URL_NOT_ALLOWED';

  job_id?: string | null;
}

export interface ExperimentalProcessingOptions {
  /**
   * If True, split table blocks into smaller chunks based on the specified chunk
   * size in the chunking option. Defaults to False.
   */
  chunk_table_blocks?: boolean;

  /**
   * You probably shouldn't use this. If True, filter out boxes with width greater
   * than 50% of the document width. Defaults to False. You probably don't want to
   * use this.
   */
  danger_filter_wide_boxes?: boolean;

  /**
   * If True, detect signatures in the document. Defaults to False.
   */
  detect_signatures?: boolean;

  /**
   * If True, configure LibreOffice conversion to block linked content from untrusted
   * documents. Defaults to True on-prem and False elsewhere.
   */
  disable_office_external_links?: boolean;

  /**
   * If extracted OCR text metadata should be embedded back into the returned PDF,
   * overwriting any existing text. Defaults to False.
   */
  embed_text_metadata_pdf?: boolean;

  /**
   * Use an experimental checkbox detection model to add checkboxes to the output,
   * defaults to False
   */
  enable_checkboxes?: boolean;

  /**
   * Use an experimental equation detection model to add equations to the output,
   * defaults to False
   */
  enable_equations?: boolean;

  /**
   * Add <sub> tag around subscripts and <sup> tag around superscripts, defaults to
   * False
   */
  enable_scripts?: boolean;

  /**
   * The configuration options for enrichment.
   */
  enrich?: EnrichConfig;

  /**
   * If True, the job will be processed with lower latency and higher priority. Uses
   * 2x the cost of a regular job. Defaults to False.
   */
  latency_sensitive?: boolean;

  /**
   * Layout enrichment is a beta feature that improves our layout and reading order
   * performance at the cost of increased latency. Defaults to False.
   */
  layout_enrichment?: boolean;

  /**
   * The layout model to use for the document. This will be deprecated in the future.
   */
  layout_model?:
    | 'default'
    | 'beta'
    | 'rfdetr'
    | 'rfdetr0302'
    | 'rfdetr0303'
    | 'rfdetrbase0218'
    | 'rfdetr0304'
    | 'qwen35_27b_0317';

  /**
   * Instead of using LibreOffice, when enabled, this flag uses a Windows VM to
   * convert files. This is slower but more accurate.
   */
  native_office_conversion?: boolean;

  /**
   * If True, enable two-stage LLM pipeline for agentic text correction on regular
   * text blocks. Defaults to False.
   */
  promptable_agentic_text_on_regular_blocks?: boolean;

  /**
   * If figure images should be returned in the result. Defaults to False.
   */
  return_figure_images?: boolean;

  /**
   * If full page images should be returned in the result. Defaults to False.
   */
  return_page_images?: boolean;

  /**
   * If table images should be returned in the result. Defaults to False.
   */
  return_table_images?: boolean;

  /**
   * Use an orientation model to detect and rotate figures as needed, defaults to
   * False
   */
  rotate_figures?: boolean;

  /**
   * Use an orientation model to detect and rotate pages as needed, defaults to True
   */
  rotate_pages?: boolean;

  /**
   * A user specified timeout, defaults to None
   */
  user_specified_timeout_seconds?: number | null;

  [k: string]: unknown;
}

export interface ExtractResponse {
  /**
   * The citations corresponding to the extracted response. If force_url_result is
   * True and citations are present, this is returned as a URL result.
   */
  citations: Array<unknown> | URLResult | null;

  response_type: 'extract';

  /**
   * The extracted response in your provided schema. This is a list of dictionaries.
   * If disable_chunking is True (default), then it will be a list of length one. If
   * force_url_result is True, this is returned as a URL result.
   */
  result: Array<unknown> | URLResult;

  usage: ExtractAPI.ExtractUsage;

  /**
   * The duration of the extract request in seconds.
   */
  duration?: number | null;

  job_id?: string | null;

  /**
   * Optional deep extract confidence metadata containing document-level confidence
   * plus a mirrored leaf-level confidence tree.
   */
  response_confidence?: { [key: string]: unknown } | null;

  /**
   * The link to the studio pipeline for the document.
   */
  studio_link?: string | null;
}

export interface FigureAgentic {
  scope: 'figure';

  /**
   * If True, use the advanced chart agent. Defaults to False.
   */
  advanced_chart_agent?: boolean;

  /**
   * Custom prompt for figure agentic.
   */
  prompt?: string | null;
}

export interface FigureSummaryConfig {
  /**
   * If True, use the advanced chart agent. Defaults to False.
   */
  advanced_chart_agent?: boolean;

  /**
   * If figure summarization should be performed.
   */
  enabled?: boolean;

  /**
   * If the figure summary prompt should override our default prompt.
   */
  override?: boolean;

  /**
   * Add information to the prompt for figure summarization. Note any visual cues
   * that should be incorporated. Example: 'When provided a diagram, extract all of
   * the figure content verbatim.'
   */
  prompt?: string;
}

export interface LargeTableChunkingConfig {
  /**
   * If large tables should be chunked into smaller tables, currently only supported
   * on spreadsheet and CSV files.
   */
  enabled?: boolean;

  /**
   * The max row/column size for a table to be chunked. Defaults to 50. Header
   * rows/columns are persisted based on heuristics.
   */
  size?: number;
}

export interface ParseResponse {
  /**
   * The duration of the parse request in seconds.
   */
  duration: number;

  job_id: string;

  /**
   * The response from the document processing service. Note that there can be two
   * types of responses, Full Result and URL Result. This is due to limitations on
   * the max return size on HTTPS. If the response is too large, it will be returned
   * as a presigned URL in the URL response. You should handle this in your
   * application.
   */
  response_type: 'parse';

  result: ParseResponse.FullResult | ParseResponse.URLResult;

  usage: SplitAPI.ParseUsage;

  /**
   * Properties embedded in the customer's original document.
   */
  document_properties?: DocumentProperties | null;

  /**
   * The storage URL of the converted PDF file.
   */
  pdf_url?: string | null;

  /**
   * The link to the studio pipeline for the document.
   */
  studio_link?: string | null;
}

export namespace ParseResponse {
  export interface FullResult {
    chunks: Array<FullResult.Chunk>;

    /**
     * type = 'full'
     */
    type: 'full';

    custom?: unknown;

    ocr?: FullResult.Ocr | null;
  }

  export namespace FullResult {
    export interface Chunk {
      blocks: Array<Chunk.Block>;

      /**
       * The content of the chunk extracted from the document.
       */
      content: string;

      /**
       * Chunk content optimized for embedding and retrieval.
       */
      embed: string;

      /**
       * The enriched content of the chunk extracted from the document.
       */
      enriched: string | null;

      /**
       * Whether the enrichment was successful.
       */
      enrichment_success?: boolean;
    }

    export namespace Chunk {
      export interface Block {
        /**
         * The bounding box of the block extracted from the document.
         */
        bbox: EditAPI.BoundingBox;

        /**
         * The content of the block extracted from the document.
         */
        content: string;

        /**
         * The type of block extracted from the document.
         */
        type:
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
          | 'Signature';

        /**
         * (Experimental) The URL/link to chart data JSON for figure blocks processed by
         * chart agent.
         */
        chart_data?: Array<string> | null;

        /**
         * The confidence for the block. It is either low or high and takes into account
         * factors like OCR and table structure
         */
        confidence?: string | null;

        /**
         * Extra metadata fields for the block. Fields like 'is_chart' will only appear
         * when set to True.
         */
        extra?: { [key: string]: unknown } | null;

        /**
         * Granular confidence scores for the block. It is a dictionary of confidence
         * scores for the block. The confidence scores will not be None if the user has
         * enabled numeric confidence scores.
         */
        granular_confidence?: Block.GranularConfidence | null;

        /**
         * (Experimental) The URL of the image associated with the block.
         */
        image_url?: string | null;

        /**
         * The original tables that were merged into this block, present when
         * merge_tables merged a table that spans pages.
         */
        merged_tables?: Array<Block.MergedTable> | null;
      }

      export namespace Block {
        export interface MergedTable {
          /**
           * The original bounding box of a table before merge_tables merged it.
           */
          bbox: EditAPI.BoundingBox;

          /**
           * The original content of a table before merge_tables merged it.
           */
          content: string;

          /**
           * (Experimental) The URL of the image for this original table fragment. Only
           * populated when settings.return_images includes 'table'.
           */
          image_url?: string | null;
        }

        /**
         * Granular confidence scores for the block. It is a dictionary of confidence
         * scores for the block. The confidence scores will not be None if the user has
         * enabled numeric confidence scores.
         */
        export interface GranularConfidence {
          extract_confidence?: number | null;

          parse_confidence?: number | null;
        }
      }
    }

    export interface Ocr {
      lines: Array<Ocr.Line>;

      words: Array<Ocr.Word>;
    }

    export namespace Ocr {
      export interface Line {
        bbox: EditAPI.BoundingBox;

        text: string;

        /**
         * The index of the chunk that the line belongs to.
         */
        chunk_index?: number | null;

        /**
         * OCR confidence score between 0 and 1, where 1 indicates highest confidence
         */
        confidence?: number | null;

        /**
         * The rotation angle in degrees, from 0 to 360, counterclockwise.
         */
        rotation?: number | null;
      }

      export interface Word {
        bbox: EditAPI.BoundingBox;

        text: string;

        /**
         * The index of the chunk that the word belongs to.
         */
        chunk_index?: number | null;

        /**
         * OCR confidence score between 0 and 1, where 1 indicates highest confidence
         */
        confidence?: number | null;

        /**
         * The rotation angle in degrees, from 0 to 360, counterclockwise.
         */
        rotation?: number | null;
      }
    }
  }

  export interface URLResult {
    result_id: string;

    /**
     * type = 'url'
     */
    type: 'url';

    url: string;
  }
}

export interface PipelineResponse {
  job_id: string;

  response_type: 'pipeline';

  result: PipelineResponse.Result;

  usage: SplitAPI.ParseUsage;
}

export namespace PipelineResponse {
  export interface Result {
    extract: Array<Result.UnionMember0> | Shared.ExtractResponse | ExtractAPI.V3Extract | null;

    parse: Shared.ParseResponse | Array<Shared.ParseResponse> | null;

    split: Shared.SplitResponse | null;

    edit?: Shared.EditResponse | null;
  }

  export namespace Result {
    /**
     * This is the response format for Extract -> Split Pipelines
     */
    export interface UnionMember0 {
      page_range: Array<number>;

      result: Shared.ExtractResponse | ExtractAPI.V3Extract;

      split_name: string;

      partition?: string | null;
    }
  }
}

export interface SplitLargeTables {
  /**
   * If True, split large tables into smaller tables. Defaults to True.
   */
  enabled?: boolean;

  /**
   * The size of the tables to split into. Defaults to 50. Use 'row' and 'column' to
   * independently specify the number of rows and columns to include when splitting.
   * If you only want to split by rows or columns, set the other value to None.
   */
  size?: number | SplitLargeTables.SplitLargeTableSizes;
}

export namespace SplitLargeTables {
  export interface SplitLargeTableSizes {
    /**
     * The number of columns to include in each chunk when splitting large tables. Does
     * not chunk columns if set to None.
     */
    column?: number | null;

    /**
     * The number of rows to include in each chunk when splitting large tables. Does
     * not chunk rows if set to None.
     */
    row?: number | null;
  }
}

export interface SplitResponse {
  response_type: 'split';

  /**
   * The split result. If force_url_result is True, this is returned as a URL result.
   */
  result: SplitResponse.SplitResult | SplitResponse.DeepSplitResult | URLResult;

  usage: SplitAPI.ParseUsage;

  /**
   * The duration of the split request in seconds.
   */
  duration?: number | null;

  /**
   * The unique identifier for the split job.
   */
  job_id?: string | null;
}

export namespace SplitResponse {
  export interface SplitResult {
    section_mapping: { [key: string]: Array<number> } | null;

    splits: Array<SplitResult.Split>;
  }

  export namespace SplitResult {
    export interface Split {
      name: string;

      pages: Array<number>;

      conf?: 'high' | 'low';

      partitions?: Array<Split.Partition> | null;
    }

    export namespace Split {
      export interface Partition {
        name: string;

        pages: Array<number>;

        conf?: 'high' | 'low';
      }
    }
  }

  export interface DeepSplitResult {
    splits: Array<DeepSplitResult.Split>;
  }

  export namespace DeepSplitResult {
    export interface Split {
      name: string;

      pages: Array<SplitAPI.DeepSplitPageEvidence>;

      partitions?: Array<Split.Partition> | null;
    }

    export namespace Split {
      export interface Partition {
        name: string;

        pages: Array<SplitAPI.DeepSplitPageEvidence>;
      }
    }
  }
}

export interface SvixWebhookConfig {
  /**
   * A list of Svix channels the message will be delivered down, omit to send to all
   * channels.
   */
  channels?: Array<string>;

  mode?: 'svix';
}

export interface TableAgentic {
  scope: 'table';

  /**
   * Mode for table agentic: 'default' selectively applies enrichment only to tables
   * likely to benefit, and 'max' runs enrichment on all tables.
   */
  mode?: 'default' | 'auto' | 'max';

  /**
   * Custom prompt for table agentic.
   */
  prompt?: string | null;
}

export interface TableSummaryConfig {
  /**
   * If table summarization should be performed.
   */
  enabled?: boolean;

  /**
   * Add information to the prompt for table summarization.
   */
  prompt?: string;
}

export interface TextAgentic {
  scope: 'text';

  /**
   * Custom instructions for agentic text. Note: This only applies to form regions
   * (key-value).
   */
  prompt?: string | null;
}

export interface URLResult {
  result_id: string;

  /**
   * type = 'url'
   */
  type: 'url';

  url: string;
}

export interface Upload {
  file_id: string;

  presigned_url?: string | null;
}

export interface WebhookConfigNew {
  /**
   * A list of Svix channels the message will be delivered down, omit to send to all
   * channels.
   */
  channels?: Array<string>;

  /**
   * JSON metadata included in webhook request body
   */
  metadata?: unknown;

  /**
   * The mode to use for webhook delivery. Defaults to 'disabled'. We recommend using
   * 'svix' for production environments.
   */
  mode?: 'disabled' | 'svix' | 'direct';

  /**
   * The URL to send the webhook to (if using direct webhoook).
   */
  url?: string;
}
