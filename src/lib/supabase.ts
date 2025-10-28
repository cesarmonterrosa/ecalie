import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jvxjcjkewypemeearjae.supabase.co";
const supabaseAnonKey = "sb_publishable_54Vi8fJSKsoCNewhvnzlqQ_kCyx_prS";

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
