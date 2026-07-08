export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          leido: boolean
          mensaje: string
          nombre: string
        }
        Insert: {
          created_at?: string
          email?: string
          id?: string
          leido?: boolean
          mensaje?: string
          nombre?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          leido?: boolean
          mensaje?: string
          nombre?: string
        }
        Relationships: []
      }
      experience: {
        Row: {
          bullets: string[]
          created_at: string
          dot_color: string | null
          empresa: string
          fecha_fin: string | null
          fecha_inicio: string | null
          id: string
          orden: number
          rol: string
          tech_tags: string[]
          ubicacion: string | null
        }
        Insert: {
          bullets?: string[]
          created_at?: string
          dot_color?: string | null
          empresa?: string
          fecha_fin?: string | null
          fecha_inicio?: string | null
          id?: string
          orden?: number
          rol?: string
          tech_tags?: string[]
          ubicacion?: string | null
        }
        Update: {
          bullets?: string[]
          created_at?: string
          dot_color?: string | null
          empresa?: string
          fecha_fin?: string | null
          fecha_inicio?: string | null
          id?: string
          orden?: number
          rol?: string
          tech_tags?: string[]
          ubicacion?: string | null
        }
        Relationships: []
      }
      profile: {
        Row: {
          bio: string
          email: string | null
          foto_url: string | null
          github_url: string | null
          id: string
          linkedin_url: string | null
          nombre: string
          rol: string
          singleton: boolean
          tagline: string
          telefono: string | null
          twitter_url: string | null
          ubicacion: string | null
          updated_at: string
          website_url: string | null
        }
        Insert: {
          bio?: string
          email?: string | null
          foto_url?: string | null
          github_url?: string | null
          id?: string
          linkedin_url?: string | null
          nombre?: string
          rol?: string
          singleton?: boolean
          tagline?: string
          telefono?: string | null
          twitter_url?: string | null
          ubicacion?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          bio?: string
          email?: string | null
          foto_url?: string | null
          github_url?: string | null
          id?: string
          linkedin_url?: string | null
          nombre?: string
          rol?: string
          singleton?: boolean
          tagline?: string
          telefono?: string | null
          twitter_url?: string | null
          ubicacion?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      projects: {
        Row: {
          bg: string | null
          created_at: string
          demo_url: string | null
          descripcion_corta: string
          descripcion_larga: string
          destacado: boolean
          estado: string
          glyph: string | null
          id: string
          imagen_url: string | null
          orden: number
          repo_url: string | null
          tech_tags: string[]
          titulo: string
        }
        Insert: {
          bg?: string | null
          created_at?: string
          demo_url?: string | null
          descripcion_corta?: string
          descripcion_larga?: string
          destacado?: boolean
          estado?: string
          glyph?: string | null
          id?: string
          imagen_url?: string | null
          orden?: number
          repo_url?: string | null
          tech_tags?: string[]
          titulo?: string
        }
        Update: {
          bg?: string | null
          created_at?: string
          demo_url?: string | null
          descripcion_corta?: string
          descripcion_larga?: string
          destacado?: boolean
          estado?: string
          glyph?: string | null
          id?: string
          imagen_url?: string | null
          orden?: number
          repo_url?: string | null
          tech_tags?: string[]
          titulo?: string
        }
        Relationships: []
      }
      services: {
        Row: {
          color: string | null
          created_at: string
          descripcion: string
          icono: string | null
          id: string
          orden: number
          tags: string[]
          titulo: string
        }
        Insert: {
          color?: string | null
          created_at?: string
          descripcion?: string
          icono?: string | null
          id?: string
          orden?: number
          tags?: string[]
          titulo?: string
        }
        Update: {
          color?: string | null
          created_at?: string
          descripcion?: string
          icono?: string | null
          id?: string
          orden?: number
          tags?: string[]
          titulo?: string
        }
        Relationships: []
      }
      skills: {
        Row: {
          categoria: string
          created_at: string
          id: string
          logo: string | null
          nombre: string
          orden: number
        }
        Insert: {
          categoria?: string
          created_at?: string
          id?: string
          logo?: string | null
          nombre?: string
          orden?: number
        }
        Update: {
          categoria?: string
          created_at?: string
          id?: string
          logo?: string | null
          nombre?: string
          orden?: number
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          avatar_url: string | null
          created_at: string
          id: string
          nombre: string
          orden: number
          rol: string
          texto: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          nombre?: string
          orden?: number
          rol?: string
          texto?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          nombre?: string
          orden?: number
          rol?: string
          texto?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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

export const Constants = {
  public: {
    Enums: {},
  },
} as const
