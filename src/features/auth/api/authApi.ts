import { supabase } from "../../../lib/supabase";

type SignUpTypes = {
  name: string;
  email: string;
  password: string;
};

type SignInTypes = {
  email: string;
  password: string;
};

export const signUp = async ({ name, email, password }: SignUpTypes) => {
  console.log("Signup email:", JSON.stringify(email));
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name },
    },
  });

  if (error) {
    throw error;
  }
  return data;
};

export const signIn = async ({ email, password }: SignInTypes) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) {
    throw error;
  }
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw error;
  }
};
