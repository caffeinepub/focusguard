import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Set "mo:core/Set";
import Array "mo:core/Array";
import Time "mo:core/Time";
import List "mo:core/List";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Nat "mo:core/Nat";

actor {
  type TimeStamp = Time.Time;
  type AppName = Text;
  type Minutes = Nat;

  type SessionType = {
    #focusMode;
    #studyMode;
  };

  type ScreenTimeSession = {
    appName : AppName;
    startTime : TimeStamp;
    endTime : TimeStamp;
    duration : Minutes;
  };

  type AppLimitConfig = {
    appName : AppName;
    dailyLimit : Minutes;
    isLocked : Bool;
  };

  type FocusSession = {
    sessionType : SessionType;
    startTime : TimeStamp;
    endTime : TimeStamp;
    duration : Minutes;
    blockedApps : [AppName];
    completed : Bool;
  };

  let screenTimeSessionStore = List.empty<ScreenTimeSession>();
  let appLimitStore = Map.empty<AppName, AppLimitConfig>();
  let focusSessionStore = List.empty<FocusSession>();

  type AppUsage = {
    appName : Text;
    totalDuration : Nat;
  };

  module AppUsage {
    public func compare(a : AppUsage, b : AppUsage) : Order.Order {
      Nat.compare(b.totalDuration, a.totalDuration);
    };
  };

  public shared ({ caller }) func startScreenTimeSession(appName : AppName) : async TimeStamp {
    Time.now();
  };

  public shared ({ caller }) func stopScreenTimeSession(appName : AppName, startTime : TimeStamp) : async ScreenTimeSession {
    let endTime = Time.now();
    let duration = Int.abs(endTime - startTime) / 1_000_000_000 / 60;

    let session : ScreenTimeSession = {
      appName;
      startTime;
      endTime;
      duration;
    };
    screenTimeSessionStore.add(session);

    session;
  };

  public shared ({ caller }) func setAppLimit(appName : AppName, dailyLimit : Minutes) : async () {
    let config : AppLimitConfig = {
      appName;
      dailyLimit;
      isLocked = false;
    };
    appLimitStore.add(appName, config);
  };

  public query ({ caller }) func isAppLimitExceeded(appName : AppName) : async Bool {
    let iter = screenTimeSessionStore.filter(func(s) { s.appName == appName });
    let totalUsage = iter.foldLeft(0, func(sum, s) { sum + s.duration });

    switch (appLimitStore.get(appName)) {
      case (?config) {
        totalUsage > config.dailyLimit;
      };
      case (null) { false };
    };
  };

  public shared ({ caller }) func startFocusSession(sessionType : SessionType, duration : Minutes, blockedApps : [AppName]) : async TimeStamp {
    Time.now();
  };

  public shared ({ caller }) func completeFocusSession(sessionType : SessionType, startTime : TimeStamp, blockedApps : [AppName]) : async FocusSession {
    let endTime = Time.now();
    let duration = Int.abs(endTime - startTime) / 1_000_000_000 / 60;

    let session : FocusSession = {
      sessionType;
      startTime;
      endTime;
      duration;
      blockedApps;
      completed = true;
    };
    focusSessionStore.add(session);

    session;
  };

  public query ({ caller }) func getTopApps() : async [AppUsage] {
    let appUsageMap = Map.empty<AppName, Nat>();

    for (session in screenTimeSessionStore.values()) {
      let existing = switch (appUsageMap.get(session.appName)) {
        case (null) { 0 };
        case (?value) { value };
      };
      appUsageMap.add(session.appName, existing + session.duration);
    };

    let appUsageIter = appUsageMap.entries().map(func((appName, totalDuration)) { { appName; totalDuration } });
    let appUsageArray = appUsageIter.toArray().sort().sliceToArray(0, 5);
    appUsageArray;
  };

  public query ({ caller }) func getCompletedFocusSessions() : async [FocusSession] {
    focusSessionStore.filter(func(session) { session.completed }).toArray();
  };
};
