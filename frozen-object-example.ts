type FrozenObject<T> =
  T extends (...args: any[]) => any ? T :
  T extends Array<infer U> ? Array<FrozenObject<U>> :
  T extends object ? { readonly [K in keyof T]: FrozenObject<T[K]> } :
  T;

type User = {
  profile: {
    name: string;
    address: {
      city: string;
    };
  };
  tags: string[];
};

const frozenUser: FrozenObject<User> = {
  profile: {
    name: "Alice",
    address: {
      city: "Seattle",
    },
  },
  tags: ["staff"],
};

// Viewed directly as FrozenObject<User> => readonly at every level.
// frozenUser.profile = { name: "Brian", address: { city: "Boston" } }; // Error
// frozenUser.profile.name = "Brian"; // Error
// frozenUser.profile.address.city = "Boston"; // Error
frozenUser.tags.push("admin"); // Allowed: the array type itself is still mutable
frozenUser.tags[0] = "admin"; // Allowed

function updateUser(user: User) {
  user.profile.name = "Brian";
  user.profile.address.city = "Boston";
  user.tags.push("admin");
}

// The same value can still be passed into existing code that expects User.
updateUser(frozenUser);

const mutableView: User = frozenUser;
mutableView.profile.name = "Clara"; // Allowed
