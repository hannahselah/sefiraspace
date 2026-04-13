export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string | null;
          onboarding_completed: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name?: string | null;
          onboarding_completed?: boolean;
        };
        Update: {
          display_name?: string | null;
          onboarding_completed?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      sefirotic_paths: {
        Row: {
          id: string;
          slug: string;
          name: string;
          sefirah_a: string;
          sefirah_b: string;
          core_dynamic: string;
          description: string;
          educational_context: string | null;
          display_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          sefirah_a: string;
          sefirah_b: string;
          core_dynamic: string;
          description: string;
          educational_context?: string | null;
          display_order?: number;
        };
        Update: {
          slug?: string;
          name?: string;
          sefirah_a?: string;
          sefirah_b?: string;
          core_dynamic?: string;
          description?: string;
          educational_context?: string | null;
          display_order?: number;
        };
        Relationships: [];
      };
      path_content: {
        Row: {
          id: string;
          path_id: string;
          content_type: Database['public']['Enums']['content_type'];
          title: string;
          description: string | null;
          media_url: string | null;
          journal_prompt: string | null;
          duration_seconds: number | null;
          is_placeholder: boolean;
          display_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          path_id: string;
          content_type: Database['public']['Enums']['content_type'];
          title: string;
          description?: string | null;
          media_url?: string | null;
          journal_prompt?: string | null;
          duration_seconds?: number | null;
          is_placeholder?: boolean;
          display_order?: number;
        };
        Update: {
          path_id?: string;
          content_type?: Database['public']['Enums']['content_type'];
          title?: string;
          description?: string | null;
          media_url?: string | null;
          journal_prompt?: string | null;
          duration_seconds?: number | null;
          is_placeholder?: boolean;
          display_order?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'path_content_path_id_fkey';
            columns: ['path_id'];
            isOneToOne: false;
            referencedRelation: 'sefirotic_paths';
            referencedColumns: ['id'];
          },
        ];
      };
      user_assessments: {
        Row: {
          id: string;
          user_id: string;
          path_id: string;
          answers: Record<string, unknown>;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          path_id: string;
          answers?: Record<string, unknown>;
        };
        Update: {
          path_id?: string;
          answers?: Record<string, unknown>;
        };
        Relationships: [
          {
            foreignKeyName: 'user_assessments_path_id_fkey';
            columns: ['path_id'];
            isOneToOne: false;
            referencedRelation: 'sefirotic_paths';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: {
      delete_user_account: {
        Args: Record<string, never>;
        Returns: void;
      };
    };
    Enums: {
      content_type: 'video' | 'audio' | 'journal';
    };
    CompositeTypes: Record<string, never>;
  };
}

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];

export type Enums<T extends keyof Database['public']['Enums']> =
  Database['public']['Enums'][T];
