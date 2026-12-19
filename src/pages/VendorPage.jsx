import { Link, useParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function VendorPage() {
  const { id } = useParams();
  const { vendor, menu, loading, error } = useVendor(id);

  if (loading) return <Loading />;

  if (error)
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );

  if (!vendor)
    return (
      <p>
        Vendor not found. <Link to="/">Back to vendors</Link>
      </p>
    );

  // Each cart line must know its vendor, so orders can be split per vendor.
  const items = menu.map((item) => ({
    ...item,
    vendorId: vendor.id,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }));

  return (
    <section className="container">
      <p>
        <Link to="/" className="btn btn-small back-button">
          ← All vendors
        </Link>
      </p>
      <h1 className="section-title">{vendor.name}</h1>
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>
      <MenuList items={items} />
    </section>
  );
}

export default VendorPage;
