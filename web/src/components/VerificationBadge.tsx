import { VerificationStatus } from '../types/city';

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  switch (status) {
    case 'verified':
      return <span className="badge badge-verified">Verified Source</span>;
    case 'unconfirmed_date':
      return <span className="badge badge-sample">Date Unconfirmed</span>;
    case 'expired':
      return <span className="badge badge-urgent">Expired</span>;
    case 'pending_review':
      return <span className="badge badge-planned">Pending Admin Review</span>;
    case 'rejected':
      return <span className="badge badge-urgent">Rejected</span>;
  }
}
