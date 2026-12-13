rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function admin() {
      return request.auth != null && request.auth.uid == 'tVs0gRRxJXOVtcNBU7PHDpbPCT83';
    }
    match /shop/catalog {
      allow read: if true;
      allow create, update: if admin();
    }
    match /shop/counter {
      allow get: if true;
      allow create: if request.resource.data.keys().hasOnly(['n']) && request.resource.data.n == 1001
        && existsAfter(/databases/$(database)/documents/orders/1001);
      allow update: if request.resource.data.keys().hasOnly(['n']) && request.resource.data.n == resource.data.n + 1
        && existsAfter(/databases/$(database)/documents/orders/$(string(request.resource.data.n)));
    }
    match /orders/{id} {
      allow read, update, delete: if admin();
      allow create: if request.resource.data.keys().hasOnly(['n','name','phone','place','address','items','fee','status','at'])
        && request.resource.data.n is int
        && id == string(request.resource.data.n)
        && getAfter(/databases/$(database)/documents/shop/counter).data.n == request.resource.data.n
        && request.resource.data.status == 'new'
        && request.resource.data.name.size() <= 100
        && request.resource.data.phone.size() <= 20
        && request.resource.data.address.size() <= 500
        && request.resource.data.items.size() <= 50;
    }
  }
}
