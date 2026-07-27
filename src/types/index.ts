export type UserRole = 'admin' | 'member';

export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: UserRole;
  created_at: string;
}

export type UploadType = 'pdf' | 'docx' | 'txt' | 'email' | 'transcript';

export type UploadStatus = 'pending' | 'parsing' | 'extracting' | 'completed' | 'failed';

export interface LeadUpload {
  id: string;
  user_id?: string;
  filename: string;
  file_type: UploadType;
  status: UploadStatus;
  raw_content?: string;
  extracted_insights?: {
    companyName?: string;
    contactPerson?: string;
    email?: string;
    phone?: string;
    budget?: string;
    needs?: string[];
    timeline?: string;
    rawTextSummary?: string;
  };
  original_size_bytes?: number;
  created_at: string;
  processed_at?: string;
}

export type KBCategory =
  | 'Company Information'
  | 'Services'
  | 'Pricing'
  | 'FAQs'
  | 'SOPs'
  | 'Sales Guidelines'
  | 'Past Projects'
  | 'Internal Documentation';

export interface KBEntry {
  id: string;
  category: KBCategory;
  title: string;
  content: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export type DocStatus = 'draft' | 'reviewed' | 'exported';

export interface GeneratedDocument {
  id: string;
  lead_upload_id: string;
  title: string;
  content_markdown: string;
  status: DocStatus;
  version: number;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export interface Feedback {
  id: string;
  document_id: string;
  user_id?: string;
  original_content: string;
  edited_content: string;
  rating?: number;
  notes?: string;
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_id?: string;
  action: string;
  entity_type: string;
  entity_id: string;
  details?: Record<string, any>;
  created_at: string;
}
