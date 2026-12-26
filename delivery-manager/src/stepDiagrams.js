// Per-step diagrams for each case study: an input -> step -> output flow, or a before/after change.
// Keyed by case slug and step number. Every label is taken from that step's own text.
export default {
 "government-contract": [
  {
   "in": [
    "120-page SOW"
   ],
   "out": [
    "Deliverables",
    "Acceptance criteria",
    "WBS with owners"
   ]
  },
  {
   "in": [
    "Dependencies",
    "Team estimates"
   ],
   "out": [
    "Milestone plan",
    "RACI",
    "Signed baseline"
   ]
  },
  {
   "in": [
    "RAID log"
   ],
   "out": [
    "Weekly status",
    "Monthly steering",
    "Quarterly review"
   ]
  },
  {
   "in": [
    "Dependency, 6 weeks out"
   ],
   "out": [
    "C-level escalation",
    "3-week delay avoided"
   ]
  },
  {
   "in": [
    "Government client"
   ],
   "out": [
    "One honest status",
    "Fast decisions"
   ]
  }
 ],
 "android-stb-platform": [
  {
   "in": [
    "7 vendor plans"
   ],
   "out": [
    "One integrated schedule"
   ]
  },
  {
   "in": [
    "Vendor disagreements"
   ],
   "out": [
    "Decisions in hours"
   ]
  },
  {
   "in": [
    "ADB device logs"
   ],
   "out": [
    "Root cause",
    "Agreed fix"
   ]
  },
  {
   "in": [
    "Test strategy",
    "Device matrix"
   ],
   "out": [
    "Go / no-go on every release"
   ]
  },
  {
   "delta": {
    "label": "Incident detection time",
    "from": {
     "v": 90,
     "d": "90 min"
    },
    "to": {
     "v": 2,
     "d": "2 min"
    }
   }
  }
 ],
 "release-governance": [
  {
   "in": [
    "Change request"
   ],
   "out": [
    "Impact assessment",
    "Window",
    "Sign-off"
   ]
  },
  {
   "delta": {
    "label": "Manual release coordination",
    "from": {
     "v": 100,
     "d": "100"
    },
    "to": {
     "v": 76,
     "d": "76"
    }
   }
  },
  {
   "in": [
    "Release candidate"
   ],
   "out": [
    "Staged rollout",
    "Tested rollback"
   ]
  },
  {
   "delta": {
    "label": "Incident detection time",
    "from": {
     "v": 90,
     "d": "90 min"
    },
    "to": {
     "v": 2,
     "d": "2 min"
    }
   }
  },
  {
   "in": [
    "Incidents",
    "Service requests"
   ],
   "out": [
    "SLA queues",
    "Recurring fixes",
    "Tickets down 40%"
   ]
  }
 ],
 "switch-tv-platform": [
  {
   "in": [
    "The programme"
   ],
   "out": [
    "3 phases",
    "Quarterly milestones",
    "Budget checked each step"
   ]
  },
  {
   "in": [
    "35-person team",
    "3 vendor teams"
   ],
   "out": [
    "Requirements to UAT sign-off"
   ]
  },
  {
   "in": [
    "5-week offshore delay"
   ],
   "out": [
    "Re-plan",
    "Daily cadence",
    "3 weeks regained"
   ]
  },
  {
   "in": [
    "Failed migration, 680K users"
   ],
   "out": [
    "2-hour rollback",
    "Root cause",
    "Clean re-run"
   ]
  },
  {
   "in": [
    "11 markets"
   ],
   "out": [
    "Audits on schedule",
    "Zero violations, 2.1M users"
   ]
  }
 ],
 "skywards-migration": [
  {
   "in": [
    "Migration risk"
   ],
   "out": [
    "$16M exposure"
   ]
  },
  {
   "in": [
    "Member data"
   ],
   "out": [
    "Classification",
    "Access governance"
   ]
  },
  {
   "in": [
    "Oracle"
   ],
   "out": [
    "Validated stages",
    "Couchbase"
   ]
  },
  {
   "in": [
    "Live traffic"
   ],
   "out": [
    "Couchbase",
    "Zero downtime"
   ]
  }
 ],
 "myosn-app-delivery": [
  {
   "in": [
    "Apps",
    "OSN.com",
    "MyOSN retail"
   ],
   "out": [
    "One roadmap"
   ]
  },
  {
   "in": [
    "Mobile",
    "Web",
    "Backend",
    "Vendors"
   ],
   "out": [
    "One integrated schedule"
   ]
  },
  {
   "in": [
    "Each change"
   ],
   "out": [
    "Impact assessment",
    "Window",
    "Notice"
   ]
  },
  {
   "in": [
    "Each release"
   ],
   "out": [
    "Staged rollout",
    "Tested rollback"
   ]
  },
  {
   "in": [
    "Health KPIs"
   ],
   "out": [
    "Alerts",
    "Escalation to the service desk"
   ]
  }
 ],
 "subscription-lifecycle": [
  {
   "in": [
    "Subscriber journey"
   ],
   "out": [
    "Every hand-off found"
   ]
  },
  {
   "delta": {
    "label": "Order processing time",
    "from": {
     "v": 100,
     "d": "100"
    },
    "to": {
     "v": 40,
     "d": "40"
    }
   }
  },
  {
   "in": [
    "Telco subscribers"
   ],
   "out": [
    "Evergent",
    "ICC CRM",
    "One platform"
   ]
  },
  {
   "in": [
    "4 markets"
   ],
   "out": [
    "99.8% payment success"
   ]
  },
  {
   "in": [
    "Marketing",
    "Growth",
    "Compliance"
   ],
   "out": [
    "Consent",
    "Preferences",
    "Rules engines"
   ]
  }
 ],
 "telco-stb-b2b2c-b2c": [
  {
   "in": [
    "B2C",
    "B2B2C"
   ],
   "out": [
    "One platform, one plan"
   ]
  },
  {
   "in": [
    "7 vendor workstreams"
   ],
   "out": [
    "Architecture",
    "API contracts"
   ]
  },
  {
   "in": [
    "Telco box base"
   ],
   "out": [
    "API integration",
    "Deployment",
    "Release cadence"
   ]
  },
  {
   "in": [
    "Each version"
   ],
   "out": [
    "Google, Amazon, TDRA, TRA",
    "Zero failures"
   ]
  },
  {
   "in": [
    "OTA update"
   ],
   "out": [
    "Phases",
    "Fleet health dashboards"
   ]
  }
 ],
 "ai-products-delivery": [
  {
   "in": [
    "Use case"
   ],
   "out": [
    "Relevance criteria",
    "Success metrics"
   ]
  },
  {
   "in": [
    "New titles"
   ],
   "out": [
    "AI enrichment",
    "Curator approval",
    "Scheduled publishing"
   ]
  },
  {
   "in": [
    "Scale test: age filter only"
   ],
   "out": [
    "2-week hold",
    "About 9 in 10 relevant"
   ]
  },
  {
   "in": [
    "Vendor CMS"
   ],
   "out": [
    "In-house CMS",
    "Zero downtime, 680K users"
   ]
  },
  {
   "in": [
    "In-house CMS"
   ],
   "out": [
    "3 telco customers",
    "12 curators, 25,000+ titles"
   ]
  }
 ]
};
