"use client";

import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import type { IconBaseProps } from "react-icons";

/**
 * lucide-react v1 dropped brand marks, so GitHub / LinkedIn come from
 * react-icons. Wrapped here so the call sites match lucide's API shape
 * (className, and a no-op strokeWidth prop).
 */

type Props = IconBaseProps & { strokeWidth?: number };

export function Github({ strokeWidth: _s, ...props }: Props) {
  void _s;
  return <FaGithub {...props} />;
}

export function Linkedin({ strokeWidth: _s, ...props }: Props) {
  void _s;
  return <FaLinkedinIn {...props} />;
}
