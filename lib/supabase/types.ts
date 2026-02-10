/**
 * Database schema types generated from Supabase.
 * 
 * In production, these would be generated using:
 * npx supabase gen types typescript --project-id <project-id> > lib/supabase/types.ts
 * 
 * For now, we define the minimal types needed for the books table.
 */
export type Database = {
  public: {
    Tables: {
      books: {
        Row: {
          id: string;
          title: string;
          publication_date: string | null;
          isbn: string | null;
          created_at: string | null;
          cover_url: string | null;
          is_active: boolean | null;
        };
        Insert: {
          id?: string;
          title: string;
          publication_date?: string | null;
          isbn?: string | null;
          created_at?: string | null;
          cover_url?: string | null;
          is_active?: boolean | null;
        };
        Update: {
          id?: string;
          title?: string;
          publication_date?: string | null;
          isbn?: string | null;
          created_at?: string | null;
          cover_url?: string | null;
          is_active?: boolean | null;
        };
      };
      book_contents: {
        Row: {
          id: string;
          book_id: string;
          locale: string;
          content_type: string;
          content_md: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          book_id: string;
          locale: string;
          content_type: string;
          content_md: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          book_id?: string;
          locale?: string;
          content_type?: string;
          content_md?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      quotes: {
        Row: {
          id: string;
          text: string;
          author_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          text: string;
          author_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          text?: string;
          author_id?: string;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
};

