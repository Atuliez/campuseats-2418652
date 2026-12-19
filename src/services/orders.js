import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  writeBatch,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../firebase.js";

export const STATUSES = ["Received", "Preparing", "Ready", "Collected"];

// Update: change ONE field. The other fields of the order stay as they are.
export function changePickupTime(orderId, pickupTime) {
  return updateDoc(doc(db, "orders", orderId), { pickupTime });
}

// Delete: remove the whole document.
export function cancelOrder(orderId) {
  // TODO 5: return deleteDoc(...) for the document orders/{orderId}
  // Hint: the same doc(db, 'orders', orderId) as changePickupTime
  return deleteDoc(doc(db, "orders", orderId));
}

// One order per vendor in the cart, all in a single batch.
export async function placeOrders(user, cart, details) {
  const byVendor = new Map();

  for (const line of cart) {
    if (!line.vendorId) {
      throw new Error(`Cart item "${line.name}" is missing its vendorId.`);
    }

    const vendorLines = byVendor.get(line.vendorId) ?? [];
    vendorLines.push(line);
    byVendor.set(line.vendorId, vendorLines);
  }

  const batch = writeBatch(db);

  for (const [vendorId, lines] of byVendor) {
    const firstLine = lines[0];
    const ref = doc(collection(db, "orders"));

    batch.set(ref, {
      studentUid: user.uid,
      studentName: details.name,
      mahallah: details.mahallah,
      pickupTime: details.pickupTime,
      vendorId,
      vendorName: firstLine.vendorName,
      vendorOwnerUid: firstLine.vendorOwnerUid ?? null,
      items: lines.map((line) => ({
        itemId: line.id,
        name: line.name,
        price: line.price,
        qty: line.qty,
      })),
      total: lines.reduce(
        (sum, line) => sum + Number(line.price) * Number(line.qty),
        0,
      ),
      status: "Received",
      createdAt: serverTimestamp(),
    });
  }

  await batch.commit();
}

const batch = writeBatch(db);

export function subscribeToVendorOrders(ownerUid, onData, onError) {
  const q = query(
    collection(db, "orders"),
    where("vendorOwnerUid", "==", ownerUid),
  );
  return onSnapshot(
    q,
    (s) => onData(s.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  );
}

export function subscribeToMyOrders(uid, onData, onError) {
  // TODO 3: const q = query(collection(db, 'orders'), where(...)) only this student's orders
  // Hint: the field is 'studentUid' and it must equal uid.
  const q = query(collection(db, "orders"), where("studentUid", "==", uid));

  return onSnapshot(
    q,
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      // newest first; sorted here because where() + orderBy() on another field needs an index
      orders.sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? Date.now()) -
          (a.createdAt?.toMillis?.() ?? Date.now()),
      );
      onData(orders);
    },
    onError,
  );
}

export const updateOrderStatus = (orderId, status) =>
  updateDoc(doc(db, "orders", orderId), { status });
