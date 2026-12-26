// src/pages/Dashboard/notificationEvents.jsx

export function emitNotification(title, desc) {
  window.dispatchEvent(
    new CustomEvent("new-notification", {
      detail: { title, desc, time: "Just now" },
    })
  );
}

export function notifyLogin(email) {
  emitNotification("User logged in", `${email} logged in`);
}

export function notifyPackageAdded(packageName) {
  emitNotification("Package added", `${packageName} was added`);
}

export function notifyPackageUpdated(packageName) {
  emitNotification("Package updated", `${packageName} was edited`);
}

export function notifyPackageDeleted(packageName) {
  emitNotification("Package deleted", `${packageName} was removed`);
}

export function notifyBookingConfirmed(bookingInfo) {
  emitNotification("New booking received", bookingInfo);
}

export function notifyReviewDeleted(reviewer, place) {
  emitNotification("Review deleted", `Review by ${reviewer} for ${place} was removed`);
}

export function notifyUserBanned(userName) {
  emitNotification("User banned", `${userName} was banned`);
}

export function notifyUserDeleted(userName) {
  emitNotification("User deleted", `${userName} was removed`);
}