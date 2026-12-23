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
      client_reviews: {
        Row: {
          created_at: string
          date_label: string | null
          destination: string | null
          id: string
          image_path: string | null
          name: string
          position: number
          rating: number
          text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_label?: string | null
          destination?: string | null
          id?: string
          image_path?: string | null
          name: string
          position?: number
          rating?: number
          text: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date_label?: string | null
          destination?: string | null
          id?: string
          image_path?: string | null
          name?: string
          position?: number
          rating?: number
          text?: string
          updated_at?: string
        }
        Relationships: []
      }
      deals: {
        Row: {
          active: boolean
          created_at: string
          destination_name: string
          duration: string
          id: string
          image_path: string | null
          inc_breakfast: boolean
          inc_hotel: boolean
          inc_sightseeing: boolean
          inc_transport: boolean
          price: number
          price_label: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          destination_name: string
          duration: string
          id?: string
          image_path?: string | null
          inc_breakfast?: boolean
          inc_hotel?: boolean
          inc_sightseeing?: boolean
          inc_transport?: boolean
          price: number
          price_label?: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          destination_name?: string
          duration?: string
          id?: string
          image_path?: string | null
          inc_breakfast?: boolean
          inc_hotel?: boolean
          inc_sightseeing?: boolean
          inc_transport?: boolean
          price?: number
          price_label?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      destination_images: {
        Row: {
          content_type: string | null
          created_at: string
          destination_slug: string
          file_path: string
          file_size: number | null
          id: string
          is_cover: boolean
          position: number
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          content_type?: string | null
          created_at?: string
          destination_slug: string
          file_path: string
          file_size?: number | null
          id?: string
          is_cover?: boolean
          position?: number
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          content_type?: string | null
          created_at?: string
          destination_slug?: string
          file_path?: string
          file_size?: number | null
          id?: string
          is_cover?: boolean
          position?: number
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      enquiries: {
        Row: {
          budget_per_person: string | null
          created_at: string
          destination_name: string | null
          destination_slug: string
          email: string
          id: string
          itinerary_id: string | null
          itinerary_title: string | null
          name: string
          phone: string
          travel_dates: string | null
          travellers: string | null
        }
        ComputedFields: never
        Insert: {
          budget_per_person?: string | null
          created_at?: string
          destination_name?: string | null
          destination_slug: string
          email: string
          id?: string
          itinerary_id?: string | null
          itinerary_title?: string | null
          name: string
          phone: string
          travel_dates?: string | null
          travellers?: string | null
        }
        Update: {
          budget_per_person?: string | null
          created_at?: string
          destination_name?: string | null
          destination_slug?: string
          email?: string
          id?: string
          itinerary_id?: string | null
          itinerary_title?: string | null
          name?: string
          phone?: string
          travel_dates?: string | null
          travellers?: string | null
        }
        Relationships: []
      }
      hidden_default_images: {
        Row: {
          created_at: string
          destination_slug: string
          id: string
          image_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destination_slug: string
          id?: string
          image_url: string
        }
        Update: {
          created_at?: string
          destination_slug?: string
          id?: string
          image_url?: string
        }
        Relationships: []
      }
      itineraries: {
        Row: {
          ai_processed: boolean
          created_at: string
          destination: string | null
          destination_slug: string
          duration: string | null
          file_path: string
          file_size: number | null
          id: string
          overview: string | null
          parse_error: string | null
          parsed_at: string | null
          parsed_data: Json | null
          slug: string | null
          starting_price: string | null
          terms_conditions: string | null
          title: string
          updated_at: string
          uploaded_by: string | null
          visa_information: string | null
        }
        ComputedFields: never
        Insert: {
          ai_processed?: boolean
          created_at?: string
          destination?: string | null
          destination_slug: string
          duration?: string | null
          file_path: string
          file_size?: number | null
          id?: string
          overview?: string | null
          parse_error?: string | null
          parsed_at?: string | null
          parsed_data?: Json | null
          slug?: string | null
          starting_price?: string | null
          terms_conditions?: string | null
          title: string
          updated_at?: string
          uploaded_by?: string | null
          visa_information?: string | null
        }
        Update: {
          ai_processed?: boolean
          created_at?: string
          destination?: string | null
          destination_slug?: string
          duration?: string | null
          file_path?: string
          file_size?: number | null
          id?: string
          overview?: string | null
          parse_error?: string | null
          parsed_at?: string | null
          parsed_data?: Json | null
          slug?: string | null
          starting_price?: string | null
          terms_conditions?: string | null
          title?: string
          updated_at?: string
          uploaded_by?: string | null
          visa_information?: string | null
        }
        Relationships: []
      }
      itinerary_day_images: {
        Row: {
          alt_text: string
          created_at: string
          day_number: number
          file_path: string
          id: string
          itinerary_id: string
          position: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alt_text?: string
          created_at?: string
          day_number: number
          file_path: string
          id?: string
          itinerary_id: string
          position?: number
          updated_at?: string
        }
        Update: {
          alt_text?: string
          created_at?: string
          day_number?: number
          file_path?: string
          id?: string
          itinerary_id?: string
          position?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "itinerary_day_images_itinerary_id_fkey"
            columns: ["itinerary_id"]
            isOneToOne: false
            referencedRelation: "itineraries"
            referencedColumns: ["id"]
          },
        ]
      }
      itinerary_days: {
        Row: {
          created_at: string
          day_number: number
          description: string
          id: string
          itinerary_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_number: number
          description?: string
          id?: string
          itinerary_id: string
          title?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          day_number?: number
          description?: string
          id?: string
          itinerary_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "itinerary_days_itinerary_id_fkey"
            columns: ["itinerary_id"]
            isOneToOne: false
            referencedRelation: "itineraries"
            referencedColumns: ["id"]
          },
        ]
      }
      itinerary_exclusions: {
        Row: {
          created_at: string
          exclusion_text: string
          id: string
          itinerary_id: string
          position: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          exclusion_text: string
          id?: string
          itinerary_id: string
          position?: number
        }
        Update: {
          created_at?: string
          exclusion_text?: string
          id?: string
          itinerary_id?: string
          position?: number
        }
        Relationships: [
          {
            foreignKeyName: "itinerary_exclusions_itinerary_id_fkey"
            columns: ["itinerary_id"]
            isOneToOne: false
            referencedRelation: "itineraries"
            referencedColumns: ["id"]
          },
        ]
      }
      itinerary_hotels: {
        Row: {
          city: string
          created_at: string
          hotel_name: string
          id: string
          itinerary_id: string
          nights: number | null
          position: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          city?: string
          created_at?: string
          hotel_name?: string
          id?: string
          itinerary_id: string
          nights?: number | null
          position?: number
          updated_at?: string
        }
        Update: {
          city?: string
          created_at?: string
          hotel_name?: string
          id?: string
          itinerary_id?: string
          nights?: number | null
          position?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "itinerary_hotels_itinerary_id_fkey"
            columns: ["itinerary_id"]
            isOneToOne: false
            referencedRelation: "itineraries"
            referencedColumns: ["id"]
          },
        ]
      }
      itinerary_inclusions: {
        Row: {
          created_at: string
          id: string
          inclusion_text: string
          itinerary_id: string
          position: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          inclusion_text: string
          itinerary_id: string
          position?: number
        }
        Update: {
          created_at?: string
          id?: string
          inclusion_text?: string
          itinerary_id?: string
          position?: number
        }
        Relationships: [
          {
            foreignKeyName: "itinerary_inclusions_itinerary_id_fkey"
            columns: ["itinerary_id"]
            isOneToOne: false
            referencedRelation: "itineraries"
            referencedColumns: ["id"]
          },
        ]
      }
      stamp_photos: {
        Row: {
          image_path: string | null
          stamp_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          image_path?: string | null
          stamp_key: string
          updated_at?: string
        }
        Update: {
          image_path?: string | null
          stamp_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin"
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
      app_role: ["admin"],
    },
  },
} as const
