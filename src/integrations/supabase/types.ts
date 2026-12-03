export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      ai_analyses: {
        Row: {
          admin_user_id: string | null
          applied_count: number
          auto_applied: boolean
          created_at: string
          extracted_count: number
          id: string
          matched_count: number
          notified_count: number
          template_excerpt: string
        }
        ComputedFields: never
        Insert: {
          admin_user_id?: string | null
          applied_count?: number
          auto_applied?: boolean
          created_at?: string
          extracted_count?: number
          id?: string
          matched_count?: number
          notified_count?: number
          template_excerpt: string
        }
        Update: {
          admin_user_id?: string | null
          applied_count?: number
          auto_applied?: boolean
          created_at?: string
          extracted_count?: number
          id?: string
          matched_count?: number
          notified_count?: number
          template_excerpt?: string
        }
        Relationships: []
      }
      availability_overrides: {
        Row: {
          available: boolean
          id: string
          kind: string
          title: string | null
          tmdb_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          available: boolean
          id?: string
          kind: string
          title?: string | null
          tmdb_id: number
          updated_at?: string
        }
        Update: {
          available?: boolean
          id?: string
          kind?: string
          title?: string | null
          tmdb_id?: number
          updated_at?: string
        }
        Relationships: []
      }
      catalog_items: {
        Row: {
          category: string | null
          created_at: string
          id: string
          kind: string
          source_id: string
          stream_url: string | null
          sync_generation: string | null
          title: string
          title_normalized: string
          tmdb_id: number | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          id?: string
          kind: string
          source_id: string
          stream_url?: string | null
          sync_generation?: string | null
          title: string
          title_normalized: string
          tmdb_id?: number | null
          year?: number | null
        }
        Update: {
          category?: string | null
          created_at?: string
          id?: string
          kind?: string
          source_id?: string
          stream_url?: string | null
          sync_generation?: string | null
          title?: string
          title_normalized?: string
          tmdb_id?: number | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "catalog_items_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "m3u_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      catalog_sync_batches: {
        Row: {
          batch: number
          created_at: string
          items: NonNullable<Json>
          run_id: string
          source_id: string
        }
        ComputedFields: never
        Insert: {
          batch: number
          created_at?: string
          items: NonNullable<Json>
          run_id: string
          source_id: string
        }
        Update: {
          batch?: number
          created_at?: string
          items?: NonNullable<Json>
          run_id?: string
          source_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "catalog_sync_batches_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "m3u_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      client_daily_access: {
        Row: {
          access_date: string
          last_active_at: string
          page: string
          user_id: string
          views: number
        }
        ComputedFields: never
        Insert: {
          access_date?: string
          last_active_at?: string
          page: string
          user_id: string
          views?: number
        }
        Update: {
          access_date?: string
          last_active_at?: string
          page?: string
          user_id?: string
          views?: number
        }
        Relationships: []
      }
      content_reviews: {
        Row: {
          body: string | null
          content_key: string
          content_type: string
          created_at: string
          id: string
          poster_path: string | null
          rating: number
          title: string
          tmdb_id: number | null
          updated_at: string
          user_id: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          content_key: string
          content_type?: string
          created_at?: string
          id?: string
          poster_path?: string | null
          rating: number
          title: string
          tmdb_id?: number | null
          updated_at?: string
          user_id: string
          year?: number | null
        }
        Update: {
          body?: string | null
          content_key?: string
          content_type?: string
          created_at?: string
          id?: string
          poster_path?: string | null
          rating?: number
          title?: string
          tmdb_id?: number | null
          updated_at?: string
          user_id?: string
          year?: number | null
        }
        Relationships: []
      }
      m3u_sources: {
        Row: {
          active: boolean
          created_at: string
          id: string
          last_error: string | null
          last_status: string | null
          last_synced_at: string | null
          movies_count: number
          name: string
          series_count: number
          sync_interval_hours: number
          sync_run: string | null
          sync_started_at: string | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          last_error?: string | null
          last_status?: string | null
          last_synced_at?: string | null
          movies_count?: number
          name: string
          series_count?: number
          sync_interval_hours?: number
          sync_run?: string | null
          sync_started_at?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          last_error?: string | null
          last_status?: string | null
          last_synced_at?: string | null
          movies_count?: number
          name?: string
          series_count?: number
          sync_interval_hours?: number
          sync_run?: string | null
          sync_started_at?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      message_templates: {
        Row: {
          content: string
          id: string
          key: string
          label: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          id?: string
          key: string
          label: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          content?: string
          id?: string
          key?: string
          label?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          link: string | null
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      otp_codes: {
        Row: {
          attempts: number
          code_hash: string
          consumed_at: string | null
          created_at: string
          expires_at: string
          id: string
          payload: Json | null
          purpose: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          code_hash: string
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          payload?: Json | null
          purpose: string
          whatsapp: string
        }
        Update: {
          attempts?: number
          code_hash?: string
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          payload?: Json | null
          purpose?: string
          whatsapp?: string
        }
        Relationships: []
      }
      password_resets: {
        Row: {
          attempts: number
          code_hash: string
          created_at: string
          expires_at: string
          id: string
          token_hash: string
          used_at: string | null
          user_id: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          code_hash: string
          created_at?: string
          expires_at: string
          id?: string
          token_hash: string
          used_at?: string | null
          user_id: string
          whatsapp: string
        }
        Update: {
          attempts?: number
          code_hash?: string
          created_at?: string
          expires_at?: string
          id?: string
          token_hash?: string
          used_at?: string | null
          user_id?: string
          whatsapp?: string
        }
        Relationships: []
      }
      profile_preferences: {
        Row: {
          accent_color: string | null
          avatar_url: string | null
          created_at: string | null
          id: string
          theme_color: string | null
          tutorial_completed: boolean | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          avatar_url?: string | null
          created_at?: string | null
          id: string
          theme_color?: string | null
          tutorial_completed?: boolean | null
          updated_at?: string | null
        }
        Update: {
          accent_color?: string | null
          avatar_url?: string | null
          created_at?: string | null
          id?: string
          theme_color?: string | null
          tutorial_completed?: boolean | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_preferences_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          blocked: boolean
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          email: string | null
          full_name: string | null
          id: string
          reseller_id: string | null
          updated_at: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          blocked?: boolean
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          reseller_id?: string | null
          updated_at?: string
          whatsapp: string
        }
        Update: {
          blocked?: boolean
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          reseller_id?: string | null
          updated_at?: string
          whatsapp?: string
        }
        Relationships: []
      }
      rate_limit_hits: {
        Row: {
          bucket: string
          created_at: string
          id: number
          key: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          created_at?: string
          id?: number
          key: string
        }
        Update: {
          bucket?: string
          created_at?: string
          id?: number
          key?: string
        }
        Relationships: []
      }
      request_comments: {
        Row: {
          body: string
          created_at: string
          id: string
          request_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          request_id: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          request_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "request_comments_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "requests"
            referencedColumns: ["id"]
          },
        ]
      }
      request_logs: {
        Row: {
          changed_by: string | null
          created_at: string
          from_status: Database["public"]["Enums"]["request_status"] | null
          id: string
          note: string | null
          request_id: string
          to_status: Database["public"]["Enums"]["request_status"]
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["request_status"] | null
          id?: string
          note?: string | null
          request_id: string
          to_status: Database["public"]["Enums"]["request_status"]
        }
        Update: {
          changed_by?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["request_status"] | null
          id?: string
          note?: string | null
          request_id?: string
          to_status?: Database["public"]["Enums"]["request_status"]
        }
        Relationships: [
          {
            foreignKeyName: "request_logs_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "requests"
            referencedColumns: ["id"]
          },
        ]
      }
      request_votes: {
        Row: {
          created_at: string
          id: string
          request_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          request_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          request_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "request_votes_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "requests"
            referencedColumns: ["id"]
          },
        ]
      }
      requests: {
        Row: {
          content_type: Database["public"]["Enums"]["content_type"]
          created_at: string
          format: string | null
          id: string
          image_path: string | null
          notes: string | null
          origin: string | null
          overview: string | null
          poster_path: string | null
          rated_at: string | null
          rating: number | null
          rating_comment: string | null
          rejection_reason: string | null
          request_kind: Database["public"]["Enums"]["request_kind"]
          status: Database["public"]["Enums"]["request_status"]
          title: string
          tmdb_id: number | null
          updated_at: string
          user_id: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          content_type: Database["public"]["Enums"]["content_type"]
          created_at?: string
          format?: string | null
          id?: string
          image_path?: string | null
          notes?: string | null
          origin?: string | null
          overview?: string | null
          poster_path?: string | null
          rated_at?: string | null
          rating?: number | null
          rating_comment?: string | null
          rejection_reason?: string | null
          request_kind?: Database["public"]["Enums"]["request_kind"]
          status?: Database["public"]["Enums"]["request_status"]
          title: string
          tmdb_id?: number | null
          updated_at?: string
          user_id: string
          year?: number | null
        }
        Update: {
          content_type?: Database["public"]["Enums"]["content_type"]
          created_at?: string
          format?: string | null
          id?: string
          image_path?: string | null
          notes?: string | null
          origin?: string | null
          overview?: string | null
          poster_path?: string | null
          rated_at?: string | null
          rating?: number | null
          rating_comment?: string | null
          rejection_reason?: string | null
          request_kind?: Database["public"]["Enums"]["request_kind"]
          status?: Database["public"]["Enums"]["request_status"]
          title?: string
          tmdb_id?: number | null
          updated_at?: string
          user_id?: string
          year?: number | null
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: string | null
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value?: string | null
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string | null
        }
        Relationships: []
      }
      ticket_messages: {
        Row: {
          created_at: string
          id: string
          is_admin: boolean
          message: string
          ticket_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_admin?: boolean
          message: string
          ticket_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_admin?: boolean
          message?: string
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          created_at: string
          description: string
          id: string
          status: Database["public"]["Enums"]["ticket_status"]
          subject: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          status?: Database["public"]["Enums"]["ticket_status"]
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          status?: Database["public"]["Enums"]["ticket_status"]
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          referral_code: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          referral_code?: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          referral_code?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_sessions: {
        Row: {
          created_at: string | null
          id: string
          ip_address: string | null
          last_active_at: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          ip_address?: string | null
          last_active_at?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          ip_address?: string | null
          last_active_at?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      wa_messages: {
        Row: {
          body: string
          contact_name: string | null
          created_at: string
          direction: string
          id: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          body: string
          contact_name?: string | null
          created_at?: string
          direction: string
          id?: string
          whatsapp: string
        }
        Update: {
          body?: string
          contact_name?: string | null
          created_at?: string
          direction?: string
          id?: string
          whatsapp?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_request_comment: {
        Args: { _body: string; _request_id: string }
        Returns: string
      }
      admin_access_summary: { Args: { _days?: number }; Returns: Json }
      admin_active_whatsapps: {
        Args: Record<PropertyKey, never>
        Returns: {
          full_name: string
          user_id: string
          whatsapp: string
        }[]
      }
      admin_duplicate_requests: {
        Args: Record<PropertyKey, never>
        Returns: {
          content_type: string
          count: number
          normalized_title: string
          request_ids: string[]
          request_kind: string
          sample_title: string
          user_ids: string[]
          year: number
        }[]
      }
      admin_list_resellers: {
        Args: Record<PropertyKey, never>
        Returns: {
          clients: number
          full_name: string
          id: string
          whatsapp: string
        }[]
      }
      admin_list_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          blocked: boolean
          created_at: string
          email: string
          full_name: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          whatsapp: string
        }[]
      }
      admin_send_notification: {
        Args: {
          _body: string
          _link: string
          _title: string
          _whatsapp: string
        }
        Returns: Json
      }
      admin_set_reseller_by_wa: {
        Args: { _make: boolean; _whatsapp: string }
        Returns: Json
      }
      admin_set_user_blocked: {
        Args: { _blocked: boolean; _user_id: string }
        Returns: undefined
      }
      admin_set_user_role: {
        Args: { _role: Database["public"]["Enums"]["app_role"]; _user: string }
        Returns: undefined
      }
      admin_soft_delete_user: { Args: { _user_id: string }; Returns: undefined }
      admin_top_clients: {
        Args: { _limit?: number }
        Returns: {
          completed: number
          full_name: string
          last_request: string
          pending: number
          rejected: number
          total: number
          user_id: string
          whatsapp: string
        }[]
      }
      admin_update_user: {
        Args: {
          _email: string
          _full_name: string
          _user_id: string
          _whatsapp: string
        }
        Returns: undefined
      }
      bot_client_status: {
        Args: { _secret: string; _whatsapp: string }
        Returns: Json
      }
      bot_config_by_secret: {
        Args: { _secret: string }
        Returns: {
          enabled: boolean
          message: string
          orders_enabled: boolean
        }[]
      }
      bot_create_request: {
        Args: {
          _content_type?: string
          _request_kind?: string
          _secret: string
          _title: string
          _whatsapp: string
        }
        Returns: Json
      }
      bot_log_message: {
        Args: {
          _body: string
          _direction: string
          _name?: string
          _secret: string
          _whatsapp: string
        }
        Returns: undefined
      }
      bot_try_hit: {
        Args: { _key: string; _secret: string; _ttl_seconds?: number }
        Returns: boolean
      }
      catalog_cron_append: {
        Args: { _items: Json; _secret: string; _source_id: string }
        Returns: number
      }
      catalog_cron_due_sources: {
        Args: { _secret: string }
        Returns: {
          id: string
          name: string
          url: string
        }[]
      }
      catalog_cron_finish: {
        Args: {
          _error: string
          _movies: number
          _secret: string
          _series: number
          _source_id: string
          _status: string
        }
        Returns: undefined
      }
      catalog_cron_replace: {
        Args: { _items: Json; _secret: string; _source_id: string }
        Returns: number
      }
      catalog_lookup: { Args: { _items: Json }; Returns: Json }
      catalog_sync_authorize: { Args: { _secret: string }; Returns: undefined }
      catalog_sync_commit: {
        Args: {
          _batches: number
          _run: string
          _secret?: string
          _source_id: string
          _total: number
        }
        Returns: Json
      }
      catalog_sync_fail: {
        Args: {
          _error: string
          _run: string
          _secret?: string
          _source_id: string
        }
        Returns: undefined
      }
      catalog_sync_stage: {
        Args: {
          _batch: number
          _items: Json
          _run: string
          _secret?: string
          _source_id: string
        }
        Returns: number
      }
      catalog_sync_start: {
        Args: { _run: string; _secret?: string; _source_id: string }
        Returns: undefined
      }
      claim_reseller_referral: { Args: { _reseller: string }; Returns: Json }
      community_requests: {
        Args: { _limit?: number }
        Returns: {
          author_initials: string
          comments: number
          content_type: string
          created_at: string
          poster_path: string
          request_id: string
          request_kind: string
          status: string
          title: string
          voted: boolean
          votes: number
          year: number
        }[]
      }
      complete_wa_password_reset: {
        Args: { _code_hash: string; _new_password: string; _token_hash: string }
        Returns: undefined
      }
      content_review_stats: {
        Args: { _keys: string[] }
        Returns: {
          avg_rating: number
          content_key: string
          my_rating: number
          total: number
        }[]
      }
      delete_request_comment: { Args: { _id: string }; Returns: undefined }
      email_by_whatsapp: { Args: { _whatsapp: string }; Returns: string }
      find_community_duplicate: {
        Args: {
          _content_type: string
          _request_kind: string
          _title: string
          _year: number
        }
        Returns: {
          author_initials: string
          mine: boolean
          poster_path: string
          request_id: string
          request_kind: string
          status: string
          title: string
          voted: boolean
          votes: number
          year: number
        }[]
      }
      find_profile_by_wa: { Args: { _phone: string }; Returns: string }
      get_message_template: { Args: { _key: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_blocked: { Args: { _user_id: string }; Returns: boolean }
      list_content_reviews: {
        Args: { _content_key: string }
        Returns: {
          author_initials: string
          body: string
          created_at: string
          id: string
          mine: boolean
          rating: number
        }[]
      }
      list_request_comments: {
        Args: { _request_id: string }
        Returns: {
          author_initials: string
          avatar_url: string
          body: string
          created_at: string
          id: string
          mine: boolean
        }[]
      }
      mask_name: { Args: { _name: string }; Returns: string }
      normalize_phone: { Args: { _phone: string }; Returns: string }
      rate_limit_check_and_hit: {
        Args: { _bucket: string; _key: string; _window_seconds: number }
        Returns: number
      }
      record_client_access: { Args: { _page: string }; Returns: undefined }
      request_timeline: {
        Args: { _request_id: string }
        Returns: {
          created_at: string
          from_status: string
          note: string
          to_status: string
        }[]
      }
      request_wa_password_reset: {
        Args: {
          _code_hash: string
          _token_hash: string
          _ttl_seconds: number
          _whatsapp: string
        }
        Returns: undefined
      }
      reseller_client_requests: {
        Args: { _client: string }
        Returns: {
          content_type: string
          created_at: string
          id: string
          request_kind: string
          status: string
          title: string
        }[]
      }
      reseller_ensure_referral_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      reseller_link_client: { Args: { _whatsapp: string }; Returns: Json }
      reseller_list_clients: {
        Args: Record<PropertyKey, never>
        Returns: {
          completed: number
          created_at: string
          full_name: string
          id: string
          last_request: string
          pending: number
          today: number
          total: number
          whatsapp: string
        }[]
      }
      reseller_unlink_client: { Args: { _client: string }; Returns: undefined }
      resolve_referral_code: { Args: { _code: string }; Returns: string }
      toggle_request_vote: { Args: { _request_id: string }; Returns: Json }
      top_reviewed_content: {
        Args: { _limit?: number }
        Returns: {
          avg_rating: number
          content_key: string
          content_type: string
          my_rating: number
          poster_path: string
          title: string
          total: number
          year: number
        }[]
      }
      track_session: { Args: Record<PropertyKey, never>; Returns: undefined }
      upsert_content_review: {
        Args: {
          _body: string
          _content_key: string
          _content_type: string
          _poster_path: string
          _rating: number
          _title: string
          _tmdb_id: number
          _year: number
        }
        Returns: string
      }
      wa_log: {
        Args: {
          _body: string
          _direction: string
          _name?: string
          _whatsapp: string
        }
        Returns: undefined
      }
      weekly_news: {
        Args: { _days?: number }
        Returns: {
          completed_at: string
          content_type: string
          poster_path: string
          request_id: string
          request_kind: string
          title: string
          year: number
        }[]
      }
      whatsapp_exists: { Args: { _whatsapp: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "revendedor" | "cliente"
      content_type: "movie" | "tv"
      request_kind: "adicao" | "atualizacao" | "conserto"
      request_status:
        | "pending"
        | "processing"
        | "added"
        | "rejected"
        | "analyzing"
        | "approved"
        | "completed"
        | "fixed"
      ticket_status: "aberto" | "em_atendimento" | "concluido" | "cancelado"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "revendedor", "cliente"],
      content_type: ["movie", "tv"],
      request_kind: ["adicao", "atualizacao", "conserto"],
      request_status: [
        "pending",
        "processing",
        "added",
        "rejected",
        "analyzing",
        "approved",
        "completed",
        "fixed",
      ],
      ticket_status: ["aberto", "em_atendimento", "concluido", "cancelado"],
    },
  },
} as const
