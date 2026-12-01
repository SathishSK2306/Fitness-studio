import { BRANCH as VELACHERY } from "./velachery";
import { BRANCH as MADIPAKKAM } from "./madipakkam";

// Order matters: Velachery is the main branch and is always listed first.
export const BRANCHES = [VELACHERY, MADIPAKKAM];

export const otherBranch = (key) => BRANCHES.find((b) => b.key !== key);
