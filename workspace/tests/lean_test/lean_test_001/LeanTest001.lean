theorem mul_zero (n : Nat) : n * 0 = 0 := by
  induction n with
  | zero => rfl
  | succ n ih =>
    simp_all
