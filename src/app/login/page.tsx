import { redirect } from 'next/navigation';

export default function LoginPage() {
  // This page is now a catch-all. Redirect to the main landing page
  // if someone navigates here directly.
  redirect('/');
}
