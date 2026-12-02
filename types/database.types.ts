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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      companies: {
        Row: {
          created_at: string
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      db_transaction: {
        Row: {
          cashier_shift: string | null
          category: string | null
          payment_method: string | null
          product_id: string | null
          product_name: string | null
          qty: number | null
          timestampt: string | null
          total_price: number | null
          transaction_id: string | null
          transaction_log: string
          type_transaction: string | null
        }
        Insert: {
          cashier_shift?: string | null
          category?: string | null
          payment_method?: string | null
          product_id?: string | null
          product_name?: string | null
          qty?: number | null
          timestampt?: string | null
          total_price?: number | null
          transaction_id?: string | null
          transaction_log: string
          type_transaction?: string | null
        }
        Update: {
          cashier_shift?: string | null
          category?: string | null
          payment_method?: string | null
          product_id?: string | null
          product_name?: string | null
          qty?: number | null
          timestampt?: string | null
          total_price?: number | null
          transaction_id?: string | null
          transaction_log?: string
          type_transaction?: string | null
        }
        Relationships: []
      }
      master_produk: {
        Row: {
          avg_qty: number | null
          harga_beli: number | null
          harga_jual: number | null
          id_produk: string
          kategori: string | null
          nama_produk: string | null
          rekomendasi_qty_stok: number | null
          stok_akhir: number | null
          stok_awal: number | null
        }
        Insert: {
          avg_qty?: number | null
          harga_beli?: number | null
          harga_jual?: number | null
          id_produk: string
          kategori?: string | null
          nama_produk?: string | null
          rekomendasi_qty_stok?: number | null
          stok_akhir?: number | null
          stok_awal?: number | null
        }
        Update: {
          avg_qty?: number | null
          harga_beli?: number | null
          harga_jual?: number | null
          id_produk?: string
          kategori?: string | null
          nama_produk?: string | null
          rekomendasi_qty_stok?: number | null
          stok_akhir?: number | null
          stok_awal?: number | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          company_id: string
          created_at: string
          full_name: string | null
          id: string
          role: string
        }
        Insert: {
          company_id: string
          created_at?: string
          full_name?: string | null
          id: string
          role?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          full_name?: string | null
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      v_stok_dinamis: {
        Row: {
          avg_qty_harian: number | null
          id_produk: string | null
          min_qty: number | null
          nama_produk: string | null
          status_stok: string | null
          stok_saat_ini: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      dashboard_summary: { Args: { filter_range: string }; Returns: Json }
      get_db_summary: { Args: { filter_range?: string }; Returns: Json }
      get_detail_transaksi: {
        Args: { p_trx_id: string }
        Returns: {
          harga_modal: number
          jumlah: number
          nama_produk: string
          trx_id: string
        }[]
      }
      get_my_company_id: { Args: never; Returns: string }
      get_pemasukan_kasir: {
        Args: { p_bulan: number; p_kasir: string }
        Returns: {
          nama_kasir: string
          total_pendapatan: number
        }[]
      }
      get_perform_kasir: {
        Args: { p_bulan: number; p_kasir: string }
        Returns: {
          nama_kasir: string
          total_pendapatan: number
        }[]
      }
      get_performa_kasir: {
        Args: { p_bulan: number; p_kasir: string }
        Returns: {
          total_pendapatan: number
        }[]
      }
      get_produk_laris: {
        Args: never
        Returns: {
          produk: string
          total_terjual: number
        }[]
      }
      get_produk_per_katalog: {
        Args: never
        Returns: {
          info_katalog: Json
        }[]
      }
      get_profit_by_category: {
        Args: never
        Returns: {
          category: string
          total_omzet: number
          total_profit: number
        }[]
      }
      get_profit_harian: {
        Args: { p_tgl: string }
        Returns: {
          produk: string
          profit: number
          trx_id: string
        }[]
      }
      get_profit_kategori: {
        Args: never
        Returns: {
          kategori: string
          total_profit: number
        }[]
      }
      get_profit_transaksi: {
        Args: { p_trx_id: string }
        Returns: {
          produk: string
          profit: number
          trx_id: string
        }[]
      }
      get_stok: { Args: never; Returns: Json }
      get_struk_transaksi: {
        Args: { p_trx_id: string }
        Returns: {
          struk: Json
        }[]
      }
      get_transaction_history: {
        Args: { period_filter?: string }
        Returns: Json
      }
      get_transaksi_kasir: {
        Args: { p_bulan: number; p_kasir: string }
        Returns: {
          nama_kasir: string
          total_pendapatan: number
        }[]
      }
      get_transksi_harian: {
        Args: { p_tanggal: string }
        Returns: {
          harga_total: number
          jumlah: number
          nama_produk: string
        }[]
      }
      getjamsibuk: {
        Args: { p_days?: number }
        Returns: {
          malam: number
          pagi: number
          siang: number
          tgl: string
        }[]
      }
      getperiodetransaksi: { Args: { p_days?: number }; Returns: Json }
      getwaktutransaksi: { Args: { p_days?: number }; Returns: Json }
      is_owner:
        | { Args: never; Returns: boolean }
        | { Args: { p_company_id: string }; Returns: boolean }
      revenue: {
        Args: never
        Returns: {
          bulan: string
          total_transaksi: number
        }[]
      }
      simpan_transaksi: {
        Args: {
          p_cart: Json
          p_cashier: string
          p_transaction_id: string
          p_type_transaction: string
        }
        Returns: undefined
      }
      simpan_transaksi_kasir: {
        Args: {
          p_cart: Json
          p_cashier: string
          p_transaction_id: string
          p_type_transaction: string
        }
        Returns: undefined
      }
      waktutransaksi: { Args: never; Returns: Json }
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
    Enums: {},
  },
} as const
