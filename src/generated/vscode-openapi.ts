// AUTO-GENERATED FILE. DO NOT EDIT.

export const vscodeDocsJson = {
  "openapi": "3.1.0",
  "info": {
    "title": "VS Code API Catalog: full proxy surface",
    "version": "1.115.0",
    "description": "Static OpenAPI catalog generated from the typed VS Code proxy surface."
  },
  "tags": [
    {
      "name": "vscode.authentication"
    },
    {
      "name": "vscode.commands"
    },
    {
      "name": "vscode.debug"
    },
    {
      "name": "vscode.env"
    },
    {
      "name": "vscode.extensions"
    },
    {
      "name": "vscode.languages"
    },
    {
      "name": "vscode.lm"
    },
    {
      "name": "vscode.window"
    },
    {
      "name": "vscode.workspace"
    }
  ],
  "paths": {
    "/vscode/authentication/getAccounts": {
      "post": {
        "operationId": "vscode.authentication.getAccounts",
        "tags": [
          "vscode.authentication"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "providerId": {
                    "type": "string"
                  }
                },
                "required": [
                  "providerId"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.authentication.getAccounts.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string"
                      },
                      "label": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "id",
                      "label"
                    ]
                  }
                }
              }
            }
          }
        }
      }
    },
    "/vscode/commands/executeCommand": {
      "post": {
        "operationId": "vscode.commands.executeCommand",
        "tags": [
          "vscode.commands"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "command": {
                    "type": "string"
                  },
                  "rest": {
                    "type": "array",
                    "items": {}
                  }
                },
                "required": [
                  "command"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.commands.executeCommand.",
            "content": {
              "application/json": {
                "schema": {}
              }
            }
          }
        }
      }
    },
    "/vscode/commands/getCommands": {
      "post": {
        "operationId": "vscode.commands.getCommands",
        "tags": [
          "vscode.commands"
        ],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "filterInternal": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.commands.getCommands.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/vscode/debug/addBreakpoints": {
      "post": {
        "operationId": "vscode.debug.addBreakpoints",
        "tags": [
          "vscode.debug"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "breakpoints": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "string"
                        },
                        "enabled": {
                          "anyOf": [
                            {
                              "enum": [
                                false
                              ],
                              "type": "boolean"
                            },
                            {
                              "enum": [
                                true
                              ],
                              "type": "boolean"
                            }
                          ]
                        },
                        "condition": {
                          "type": "string"
                        },
                        "hitCondition": {
                          "type": "string"
                        },
                        "logMessage": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "id",
                        "enabled"
                      ]
                    }
                  }
                },
                "required": [
                  "breakpoints"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.debug.addBreakpoints.",
            "content": {
              "application/json": {
                "schema": {}
              }
            }
          }
        }
      }
    },
    "/vscode/debug/removeBreakpoints": {
      "post": {
        "operationId": "vscode.debug.removeBreakpoints",
        "tags": [
          "vscode.debug"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "breakpoints": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "string"
                        },
                        "enabled": {
                          "anyOf": [
                            {
                              "enum": [
                                false
                              ],
                              "type": "boolean"
                            },
                            {
                              "enum": [
                                true
                              ],
                              "type": "boolean"
                            }
                          ]
                        },
                        "condition": {
                          "type": "string"
                        },
                        "hitCondition": {
                          "type": "string"
                        },
                        "logMessage": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "id",
                        "enabled"
                      ]
                    }
                  }
                },
                "required": [
                  "breakpoints"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.debug.removeBreakpoints.",
            "content": {
              "application/json": {
                "schema": {}
              }
            }
          }
        }
      }
    },
    "/vscode/debug/startDebugging": {
      "post": {
        "operationId": "vscode.debug.startDebugging",
        "tags": [
          "vscode.debug"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "folder": {
                    "type": "object",
                    "properties": {
                      "uri": {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      },
                      "name": {
                        "type": "string"
                      },
                      "index": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "uri",
                      "name",
                      "index"
                    ]
                  },
                  "nameOrConfiguration": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {}
                    ]
                  },
                  "parentSessionOrOptions": {
                    "anyOf": [
                      {},
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          },
                          "type": {
                            "type": "string"
                          },
                          "parentSession": {},
                          "name": {
                            "type": "string"
                          },
                          "workspaceFolder": {
                            "type": "object",
                            "properties": {
                              "uri": {
                                "type": "object",
                                "properties": {
                                  "scheme": {
                                    "type": "string"
                                  },
                                  "authority": {
                                    "type": "string"
                                  },
                                  "path": {
                                    "type": "string"
                                  },
                                  "query": {
                                    "type": "string"
                                  },
                                  "fragment": {
                                    "type": "string"
                                  },
                                  "fsPath": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "scheme",
                                  "authority",
                                  "path",
                                  "query",
                                  "fragment",
                                  "fsPath"
                                ]
                              },
                              "name": {
                                "type": "string"
                              },
                              "index": {
                                "type": "number"
                              }
                            },
                            "required": [
                              "uri",
                              "name",
                              "index"
                            ]
                          },
                          "configuration": {}
                        },
                        "required": [
                          "id",
                          "type",
                          "name",
                          "configuration"
                        ]
                      },
                      {
                        "type": "object",
                        "properties": {
                          "parentSession": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              },
                              "type": {
                                "type": "string"
                              },
                              "parentSession": {},
                              "name": {
                                "type": "string"
                              },
                              "workspaceFolder": {
                                "type": "object",
                                "properties": {
                                  "uri": {
                                    "type": "object",
                                    "properties": {
                                      "scheme": {
                                        "type": "string"
                                      },
                                      "authority": {
                                        "type": "string"
                                      },
                                      "path": {
                                        "type": "string"
                                      },
                                      "query": {
                                        "type": "string"
                                      },
                                      "fragment": {
                                        "type": "string"
                                      },
                                      "fsPath": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "scheme",
                                      "authority",
                                      "path",
                                      "query",
                                      "fragment",
                                      "fsPath"
                                    ]
                                  },
                                  "name": {
                                    "type": "string"
                                  },
                                  "index": {
                                    "type": "number"
                                  }
                                },
                                "required": [
                                  "uri",
                                  "name",
                                  "index"
                                ]
                              },
                              "configuration": {}
                            },
                            "required": [
                              "id",
                              "type",
                              "parentSession",
                              "name",
                              "configuration"
                            ]
                          },
                          "lifecycleManagedByParent": {
                            "anyOf": [
                              {},
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          },
                          "consoleMode": {
                            "anyOf": [
                              {},
                              {
                                "enum": [
                                  0
                                ],
                                "type": "number"
                              },
                              {
                                "enum": [
                                  1
                                ],
                                "type": "number"
                              }
                            ]
                          },
                          "noDebug": {
                            "anyOf": [
                              {},
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          },
                          "compact": {
                            "anyOf": [
                              {},
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          },
                          "suppressSaveBeforeStart": {
                            "anyOf": [
                              {},
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          },
                          "suppressDebugToolbar": {
                            "anyOf": [
                              {},
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          },
                          "suppressDebugStatusbar": {
                            "anyOf": [
                              {},
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          },
                          "suppressDebugView": {
                            "anyOf": [
                              {},
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          },
                          "testRun": {
                            "type": "object",
                            "properties": {
                              "name": {
                                "type": "string"
                              },
                              "token": {
                                "type": "object",
                                "properties": {
                                  "isCancellationRequested": {
                                    "anyOf": [
                                      {
                                        "enum": [
                                          false
                                        ],
                                        "type": "boolean"
                                      },
                                      {
                                        "enum": [
                                          true
                                        ],
                                        "type": "boolean"
                                      }
                                    ]
                                  }
                                },
                                "required": [
                                  "isCancellationRequested"
                                ]
                              },
                              "isPersisted": {
                                "anyOf": [
                                  {
                                    "enum": [
                                      false
                                    ],
                                    "type": "boolean"
                                  },
                                  {
                                    "enum": [
                                      true
                                    ],
                                    "type": "boolean"
                                  }
                                ]
                              }
                            },
                            "required": [
                              "token",
                              "isPersisted"
                            ]
                          }
                        },
                        "required": [
                          "lifecycleManagedByParent",
                          "consoleMode",
                          "noDebug",
                          "compact",
                          "suppressSaveBeforeStart",
                          "suppressDebugToolbar",
                          "suppressDebugStatusbar",
                          "suppressDebugView"
                        ]
                      }
                    ]
                  }
                },
                "required": [
                  "nameOrConfiguration"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.debug.startDebugging.",
            "content": {
              "application/json": {
                "schema": {
                  "anyOf": [
                    {
                      "enum": [
                        false
                      ],
                      "type": "boolean"
                    },
                    {
                      "enum": [
                        true
                      ],
                      "type": "boolean"
                    }
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/debug/stopDebugging": {
      "post": {
        "operationId": "vscode.debug.stopDebugging",
        "tags": [
          "vscode.debug"
        ],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "session": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string"
                      },
                      "type": {
                        "type": "string"
                      },
                      "parentSession": {},
                      "name": {
                        "type": "string"
                      },
                      "workspaceFolder": {
                        "type": "object",
                        "properties": {
                          "uri": {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          },
                          "name": {
                            "type": "string"
                          },
                          "index": {
                            "type": "number"
                          }
                        },
                        "required": [
                          "uri",
                          "name",
                          "index"
                        ]
                      },
                      "configuration": {}
                    },
                    "required": [
                      "id",
                      "type",
                      "parentSession",
                      "name",
                      "configuration"
                    ]
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.debug.stopDebugging.",
            "content": {
              "application/json": {
                "schema": {}
              }
            }
          }
        }
      }
    },
    "/vscode/env/asExternalUri": {
      "post": {
        "operationId": "vscode.env.asExternalUri",
        "tags": [
          "vscode.env"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "target": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  }
                },
                "required": [
                  "target"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.env.asExternalUri.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "scheme": {
                      "type": "string"
                    },
                    "authority": {
                      "type": "string"
                    },
                    "path": {
                      "type": "string"
                    },
                    "query": {
                      "type": "string"
                    },
                    "fragment": {
                      "type": "string"
                    },
                    "fsPath": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "scheme",
                    "authority",
                    "path",
                    "query",
                    "fragment",
                    "fsPath"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/env/openExternal": {
      "post": {
        "operationId": "vscode.env.openExternal",
        "tags": [
          "vscode.env"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "target": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  }
                },
                "required": [
                  "target"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.env.openExternal.",
            "content": {
              "application/json": {
                "schema": {
                  "anyOf": [
                    {
                      "enum": [
                        false
                      ],
                      "type": "boolean"
                    },
                    {
                      "enum": [
                        true
                      ],
                      "type": "boolean"
                    }
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/extensions/getExtension": {
      "post": {
        "operationId": "vscode.extensions.getExtension",
        "tags": [
          "vscode.extensions"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "extensionId": {
                    "type": "string"
                  }
                },
                "required": [
                  "extensionId"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.extensions.getExtension.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "id": {
                      "type": "string"
                    },
                    "extensionUri": {
                      "type": "object",
                      "properties": {
                        "scheme": {
                          "type": "string"
                        },
                        "authority": {
                          "type": "string"
                        },
                        "path": {
                          "type": "string"
                        },
                        "query": {
                          "type": "string"
                        },
                        "fragment": {
                          "type": "string"
                        },
                        "fsPath": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "scheme",
                        "authority",
                        "path",
                        "query",
                        "fragment",
                        "fsPath"
                      ]
                    },
                    "extensionPath": {
                      "type": "string"
                    },
                    "isActive": {
                      "anyOf": [
                        {
                          "enum": [
                            false
                          ],
                          "type": "boolean"
                        },
                        {
                          "enum": [
                            true
                          ],
                          "type": "boolean"
                        }
                      ]
                    },
                    "packageJSON": {},
                    "extensionKind": {
                      "anyOf": [
                        {
                          "enum": [
                            1
                          ],
                          "type": "number"
                        },
                        {
                          "enum": [
                            2
                          ],
                          "type": "number"
                        }
                      ]
                    },
                    "exports": {}
                  },
                  "required": [
                    "id",
                    "extensionUri",
                    "extensionPath",
                    "isActive",
                    "packageJSON",
                    "extensionKind",
                    "exports"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/languages/createDiagnosticCollection": {
      "post": {
        "operationId": "vscode.languages.createDiagnosticCollection",
        "tags": [
          "vscode.languages"
        ],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "name": {
                    "type": "string"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.languages.createDiagnosticCollection.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "name": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "name"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/languages/getLanguages": {
      "post": {
        "operationId": "vscode.languages.getLanguages",
        "tags": [
          "vscode.languages"
        ],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.languages.getLanguages.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/vscode/languages/match": {
      "post": {
        "operationId": "vscode.languages.match",
        "tags": [
          "vscode.languages"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "selector": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "language": {
                            "type": "string"
                          },
                          "notebookType": {
                            "type": "string"
                          },
                          "scheme": {
                            "type": "string"
                          },
                          "pattern": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "baseUri": {
                                    "type": "object",
                                    "properties": {
                                      "scheme": {
                                        "type": "string"
                                      },
                                      "authority": {
                                        "type": "string"
                                      },
                                      "path": {
                                        "type": "string"
                                      },
                                      "query": {
                                        "type": "string"
                                      },
                                      "fragment": {
                                        "type": "string"
                                      },
                                      "fsPath": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "scheme",
                                      "authority",
                                      "path",
                                      "query",
                                      "fragment",
                                      "fsPath"
                                    ]
                                  },
                                  "base": {
                                    "type": "string"
                                  },
                                  "pattern": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "baseUri",
                                  "base",
                                  "pattern"
                                ]
                              }
                            ]
                          }
                        },
                        "required": [
                          "pattern"
                        ]
                      },
                      {
                        "type": "array",
                        "items": {
                          "anyOf": [
                            {
                              "type": "string"
                            },
                            {
                              "type": "object",
                              "properties": {
                                "language": {
                                  "type": "string"
                                },
                                "notebookType": {
                                  "type": "string"
                                },
                                "scheme": {
                                  "type": "string"
                                },
                                "pattern": {
                                  "anyOf": [
                                    {},
                                    {
                                      "type": "string"
                                    },
                                    {
                                      "type": "object",
                                      "properties": {
                                        "baseUri": {
                                          "type": "object",
                                          "properties": {
                                            "scheme": {
                                              "type": "string"
                                            },
                                            "authority": {
                                              "type": "string"
                                            },
                                            "path": {
                                              "type": "string"
                                            },
                                            "query": {
                                              "type": "string"
                                            },
                                            "fragment": {
                                              "type": "string"
                                            },
                                            "fsPath": {
                                              "type": "string"
                                            }
                                          },
                                          "required": [
                                            "scheme",
                                            "authority",
                                            "path",
                                            "query",
                                            "fragment",
                                            "fsPath"
                                          ]
                                        },
                                        "base": {
                                          "type": "string"
                                        },
                                        "pattern": {
                                          "type": "string"
                                        }
                                      },
                                      "required": [
                                        "baseUri",
                                        "base",
                                        "pattern"
                                      ]
                                    }
                                  ]
                                }
                              },
                              "required": [
                                "pattern"
                              ]
                            }
                          ]
                        }
                      }
                    ]
                  },
                  "document": {
                    "type": "object",
                    "properties": {
                      "uri": {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      },
                      "fileName": {
                        "type": "string"
                      },
                      "isUntitled": {
                        "anyOf": [
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "languageId": {
                        "type": "string"
                      },
                      "encoding": {
                        "type": "string"
                      },
                      "version": {
                        "type": "number"
                      },
                      "isDirty": {
                        "anyOf": [
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "isClosed": {
                        "anyOf": [
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "eol": {
                        "anyOf": [
                          {
                            "enum": [
                              1
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              2
                            ],
                            "type": "number"
                          }
                        ]
                      },
                      "lineCount": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "uri",
                      "fileName",
                      "isUntitled",
                      "languageId",
                      "encoding",
                      "version",
                      "isDirty",
                      "isClosed",
                      "eol",
                      "lineCount"
                    ]
                  }
                },
                "required": [
                  "selector",
                  "document"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.languages.match.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "number"
                }
              }
            }
          }
        }
      }
    },
    "/vscode/languages/setTextDocumentLanguage": {
      "post": {
        "operationId": "vscode.languages.setTextDocumentLanguage",
        "tags": [
          "vscode.languages"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "document": {
                    "type": "object",
                    "properties": {
                      "uri": {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      },
                      "fileName": {
                        "type": "string"
                      },
                      "isUntitled": {
                        "anyOf": [
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "languageId": {
                        "type": "string"
                      },
                      "encoding": {
                        "type": "string"
                      },
                      "version": {
                        "type": "number"
                      },
                      "isDirty": {
                        "anyOf": [
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "isClosed": {
                        "anyOf": [
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "eol": {
                        "anyOf": [
                          {
                            "enum": [
                              1
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              2
                            ],
                            "type": "number"
                          }
                        ]
                      },
                      "lineCount": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "uri",
                      "fileName",
                      "isUntitled",
                      "languageId",
                      "encoding",
                      "version",
                      "isDirty",
                      "isClosed",
                      "eol",
                      "lineCount"
                    ]
                  },
                  "languageId": {
                    "type": "string"
                  }
                },
                "required": [
                  "document",
                  "languageId"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.languages.setTextDocumentLanguage.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "uri": {
                      "type": "object",
                      "properties": {
                        "scheme": {
                          "type": "string"
                        },
                        "authority": {
                          "type": "string"
                        },
                        "path": {
                          "type": "string"
                        },
                        "query": {
                          "type": "string"
                        },
                        "fragment": {
                          "type": "string"
                        },
                        "fsPath": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "scheme",
                        "authority",
                        "path",
                        "query",
                        "fragment",
                        "fsPath"
                      ]
                    },
                    "fileName": {
                      "type": "string"
                    },
                    "isUntitled": {
                      "anyOf": [
                        {
                          "enum": [
                            false
                          ],
                          "type": "boolean"
                        },
                        {
                          "enum": [
                            true
                          ],
                          "type": "boolean"
                        }
                      ]
                    },
                    "languageId": {
                      "type": "string"
                    },
                    "encoding": {
                      "type": "string"
                    },
                    "version": {
                      "type": "number"
                    },
                    "isDirty": {
                      "anyOf": [
                        {
                          "enum": [
                            false
                          ],
                          "type": "boolean"
                        },
                        {
                          "enum": [
                            true
                          ],
                          "type": "boolean"
                        }
                      ]
                    },
                    "isClosed": {
                      "anyOf": [
                        {
                          "enum": [
                            false
                          ],
                          "type": "boolean"
                        },
                        {
                          "enum": [
                            true
                          ],
                          "type": "boolean"
                        }
                      ]
                    },
                    "eol": {
                      "anyOf": [
                        {
                          "enum": [
                            1
                          ],
                          "type": "number"
                        },
                        {
                          "enum": [
                            2
                          ],
                          "type": "number"
                        }
                      ]
                    },
                    "lineCount": {
                      "type": "number"
                    }
                  },
                  "required": [
                    "uri",
                    "fileName",
                    "isUntitled",
                    "languageId",
                    "encoding",
                    "version",
                    "isDirty",
                    "isClosed",
                    "eol",
                    "lineCount"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/lm/selectChatModels": {
      "post": {
        "operationId": "vscode.lm.selectChatModels",
        "tags": [
          "vscode.lm"
        ],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "selector": {
                    "type": "object",
                    "properties": {
                      "vendor": {
                        "type": "string"
                      },
                      "family": {
                        "type": "string"
                      },
                      "version": {
                        "type": "string"
                      },
                      "id": {
                        "type": "string"
                      }
                    }
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.lm.selectChatModels.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "name": {
                        "type": "string"
                      },
                      "id": {
                        "type": "string"
                      },
                      "vendor": {
                        "type": "string"
                      },
                      "family": {
                        "type": "string"
                      },
                      "version": {
                        "type": "string"
                      },
                      "maxInputTokens": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "name",
                      "id",
                      "vendor",
                      "family",
                      "version",
                      "maxInputTokens"
                    ]
                  }
                }
              }
            }
          }
        }
      }
    },
    "/vscode/window/createTextEditorDecorationType": {
      "post": {
        "operationId": "vscode.window.createTextEditorDecorationType",
        "tags": [
          "vscode.window"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "options": {
                    "type": "object",
                    "properties": {
                      "isWholeLine": {
                        "anyOf": [
                          {},
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "rangeBehavior": {
                        "anyOf": [
                          {},
                          {
                            "enum": [
                              0
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              1
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              2
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              3
                            ],
                            "type": "number"
                          }
                        ]
                      },
                      "overviewRulerLane": {
                        "anyOf": [
                          {},
                          {
                            "enum": [
                              1
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              2
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              4
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              7
                            ],
                            "type": "number"
                          }
                        ]
                      },
                      "light": {
                        "type": "object",
                        "properties": {
                          "backgroundColor": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "outline": {
                            "type": "string"
                          },
                          "outlineColor": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "outlineStyle": {
                            "type": "string"
                          },
                          "outlineWidth": {
                            "type": "string"
                          },
                          "border": {
                            "type": "string"
                          },
                          "borderColor": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "borderRadius": {
                            "type": "string"
                          },
                          "borderSpacing": {
                            "type": "string"
                          },
                          "borderStyle": {
                            "type": "string"
                          },
                          "borderWidth": {
                            "type": "string"
                          },
                          "fontStyle": {
                            "type": "string"
                          },
                          "fontWeight": {
                            "type": "string"
                          },
                          "textDecoration": {
                            "type": "string"
                          },
                          "cursor": {
                            "type": "string"
                          },
                          "color": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "opacity": {
                            "type": "string"
                          },
                          "letterSpacing": {
                            "type": "string"
                          },
                          "gutterIconPath": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "scheme": {
                                    "type": "string"
                                  },
                                  "authority": {
                                    "type": "string"
                                  },
                                  "path": {
                                    "type": "string"
                                  },
                                  "query": {
                                    "type": "string"
                                  },
                                  "fragment": {
                                    "type": "string"
                                  },
                                  "fsPath": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "scheme",
                                  "authority",
                                  "path",
                                  "query",
                                  "fragment",
                                  "fsPath"
                                ]
                              }
                            ]
                          },
                          "gutterIconSize": {
                            "type": "string"
                          },
                          "overviewRulerColor": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "before": {
                            "type": "object",
                            "properties": {
                              "contentText": {
                                "type": "string"
                              },
                              "contentIconPath": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "scheme": {
                                        "type": "string"
                                      },
                                      "authority": {
                                        "type": "string"
                                      },
                                      "path": {
                                        "type": "string"
                                      },
                                      "query": {
                                        "type": "string"
                                      },
                                      "fragment": {
                                        "type": "string"
                                      },
                                      "fsPath": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "scheme",
                                      "authority",
                                      "path",
                                      "query",
                                      "fragment",
                                      "fsPath"
                                    ]
                                  }
                                ]
                              },
                              "border": {
                                "type": "string"
                              },
                              "borderColor": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "id"
                                    ]
                                  }
                                ]
                              },
                              "fontStyle": {
                                "type": "string"
                              },
                              "fontWeight": {
                                "type": "string"
                              },
                              "textDecoration": {
                                "type": "string"
                              },
                              "color": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "id"
                                    ]
                                  }
                                ]
                              },
                              "backgroundColor": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "id"
                                    ]
                                  }
                                ]
                              },
                              "margin": {
                                "type": "string"
                              },
                              "width": {
                                "type": "string"
                              },
                              "height": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "contentIconPath",
                              "borderColor",
                              "color",
                              "backgroundColor"
                            ]
                          },
                          "after": {
                            "type": "object",
                            "properties": {
                              "contentText": {
                                "type": "string"
                              },
                              "contentIconPath": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "scheme": {
                                        "type": "string"
                                      },
                                      "authority": {
                                        "type": "string"
                                      },
                                      "path": {
                                        "type": "string"
                                      },
                                      "query": {
                                        "type": "string"
                                      },
                                      "fragment": {
                                        "type": "string"
                                      },
                                      "fsPath": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "scheme",
                                      "authority",
                                      "path",
                                      "query",
                                      "fragment",
                                      "fsPath"
                                    ]
                                  }
                                ]
                              },
                              "border": {
                                "type": "string"
                              },
                              "borderColor": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "id"
                                    ]
                                  }
                                ]
                              },
                              "fontStyle": {
                                "type": "string"
                              },
                              "fontWeight": {
                                "type": "string"
                              },
                              "textDecoration": {
                                "type": "string"
                              },
                              "color": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "id"
                                    ]
                                  }
                                ]
                              },
                              "backgroundColor": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "id"
                                    ]
                                  }
                                ]
                              },
                              "margin": {
                                "type": "string"
                              },
                              "width": {
                                "type": "string"
                              },
                              "height": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "contentIconPath",
                              "borderColor",
                              "color",
                              "backgroundColor"
                            ]
                          }
                        },
                        "required": [
                          "backgroundColor",
                          "outlineColor",
                          "borderColor",
                          "color",
                          "gutterIconPath",
                          "overviewRulerColor"
                        ]
                      },
                      "dark": {
                        "type": "object",
                        "properties": {
                          "backgroundColor": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "outline": {
                            "type": "string"
                          },
                          "outlineColor": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "outlineStyle": {
                            "type": "string"
                          },
                          "outlineWidth": {
                            "type": "string"
                          },
                          "border": {
                            "type": "string"
                          },
                          "borderColor": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "borderRadius": {
                            "type": "string"
                          },
                          "borderSpacing": {
                            "type": "string"
                          },
                          "borderStyle": {
                            "type": "string"
                          },
                          "borderWidth": {
                            "type": "string"
                          },
                          "fontStyle": {
                            "type": "string"
                          },
                          "fontWeight": {
                            "type": "string"
                          },
                          "textDecoration": {
                            "type": "string"
                          },
                          "cursor": {
                            "type": "string"
                          },
                          "color": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "opacity": {
                            "type": "string"
                          },
                          "letterSpacing": {
                            "type": "string"
                          },
                          "gutterIconPath": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "scheme": {
                                    "type": "string"
                                  },
                                  "authority": {
                                    "type": "string"
                                  },
                                  "path": {
                                    "type": "string"
                                  },
                                  "query": {
                                    "type": "string"
                                  },
                                  "fragment": {
                                    "type": "string"
                                  },
                                  "fsPath": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "scheme",
                                  "authority",
                                  "path",
                                  "query",
                                  "fragment",
                                  "fsPath"
                                ]
                              }
                            ]
                          },
                          "gutterIconSize": {
                            "type": "string"
                          },
                          "overviewRulerColor": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "before": {
                            "type": "object",
                            "properties": {
                              "contentText": {
                                "type": "string"
                              },
                              "contentIconPath": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "scheme": {
                                        "type": "string"
                                      },
                                      "authority": {
                                        "type": "string"
                                      },
                                      "path": {
                                        "type": "string"
                                      },
                                      "query": {
                                        "type": "string"
                                      },
                                      "fragment": {
                                        "type": "string"
                                      },
                                      "fsPath": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "scheme",
                                      "authority",
                                      "path",
                                      "query",
                                      "fragment",
                                      "fsPath"
                                    ]
                                  }
                                ]
                              },
                              "border": {
                                "type": "string"
                              },
                              "borderColor": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "id"
                                    ]
                                  }
                                ]
                              },
                              "fontStyle": {
                                "type": "string"
                              },
                              "fontWeight": {
                                "type": "string"
                              },
                              "textDecoration": {
                                "type": "string"
                              },
                              "color": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "id"
                                    ]
                                  }
                                ]
                              },
                              "backgroundColor": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "id"
                                    ]
                                  }
                                ]
                              },
                              "margin": {
                                "type": "string"
                              },
                              "width": {
                                "type": "string"
                              },
                              "height": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "contentIconPath",
                              "borderColor",
                              "color",
                              "backgroundColor"
                            ]
                          },
                          "after": {
                            "type": "object",
                            "properties": {
                              "contentText": {
                                "type": "string"
                              },
                              "contentIconPath": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "scheme": {
                                        "type": "string"
                                      },
                                      "authority": {
                                        "type": "string"
                                      },
                                      "path": {
                                        "type": "string"
                                      },
                                      "query": {
                                        "type": "string"
                                      },
                                      "fragment": {
                                        "type": "string"
                                      },
                                      "fsPath": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "scheme",
                                      "authority",
                                      "path",
                                      "query",
                                      "fragment",
                                      "fsPath"
                                    ]
                                  }
                                ]
                              },
                              "border": {
                                "type": "string"
                              },
                              "borderColor": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "id"
                                    ]
                                  }
                                ]
                              },
                              "fontStyle": {
                                "type": "string"
                              },
                              "fontWeight": {
                                "type": "string"
                              },
                              "textDecoration": {
                                "type": "string"
                              },
                              "color": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "id"
                                    ]
                                  }
                                ]
                              },
                              "backgroundColor": {
                                "anyOf": [
                                  {},
                                  {
                                    "type": "string"
                                  },
                                  {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "id"
                                    ]
                                  }
                                ]
                              },
                              "margin": {
                                "type": "string"
                              },
                              "width": {
                                "type": "string"
                              },
                              "height": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "contentIconPath",
                              "borderColor",
                              "color",
                              "backgroundColor"
                            ]
                          }
                        },
                        "required": [
                          "backgroundColor",
                          "outlineColor",
                          "borderColor",
                          "color",
                          "gutterIconPath",
                          "overviewRulerColor"
                        ]
                      },
                      "backgroundColor": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "outline": {
                        "type": "string"
                      },
                      "outlineColor": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "outlineStyle": {
                        "type": "string"
                      },
                      "outlineWidth": {
                        "type": "string"
                      },
                      "border": {
                        "type": "string"
                      },
                      "borderColor": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "borderRadius": {
                        "type": "string"
                      },
                      "borderSpacing": {
                        "type": "string"
                      },
                      "borderStyle": {
                        "type": "string"
                      },
                      "borderWidth": {
                        "type": "string"
                      },
                      "fontStyle": {
                        "type": "string"
                      },
                      "fontWeight": {
                        "type": "string"
                      },
                      "textDecoration": {
                        "type": "string"
                      },
                      "cursor": {
                        "type": "string"
                      },
                      "color": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "opacity": {
                        "type": "string"
                      },
                      "letterSpacing": {
                        "type": "string"
                      },
                      "gutterIconPath": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          }
                        ]
                      },
                      "gutterIconSize": {
                        "type": "string"
                      },
                      "overviewRulerColor": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "before": {
                        "type": "object",
                        "properties": {
                          "contentText": {
                            "type": "string"
                          },
                          "contentIconPath": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "scheme": {
                                    "type": "string"
                                  },
                                  "authority": {
                                    "type": "string"
                                  },
                                  "path": {
                                    "type": "string"
                                  },
                                  "query": {
                                    "type": "string"
                                  },
                                  "fragment": {
                                    "type": "string"
                                  },
                                  "fsPath": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "scheme",
                                  "authority",
                                  "path",
                                  "query",
                                  "fragment",
                                  "fsPath"
                                ]
                              }
                            ]
                          },
                          "border": {
                            "type": "string"
                          },
                          "borderColor": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "fontStyle": {
                            "type": "string"
                          },
                          "fontWeight": {
                            "type": "string"
                          },
                          "textDecoration": {
                            "type": "string"
                          },
                          "color": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "backgroundColor": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "margin": {
                            "type": "string"
                          },
                          "width": {
                            "type": "string"
                          },
                          "height": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "contentIconPath",
                          "borderColor",
                          "color",
                          "backgroundColor"
                        ]
                      },
                      "after": {
                        "type": "object",
                        "properties": {
                          "contentText": {
                            "type": "string"
                          },
                          "contentIconPath": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "scheme": {
                                    "type": "string"
                                  },
                                  "authority": {
                                    "type": "string"
                                  },
                                  "path": {
                                    "type": "string"
                                  },
                                  "query": {
                                    "type": "string"
                                  },
                                  "fragment": {
                                    "type": "string"
                                  },
                                  "fsPath": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "scheme",
                                  "authority",
                                  "path",
                                  "query",
                                  "fragment",
                                  "fsPath"
                                ]
                              }
                            ]
                          },
                          "border": {
                            "type": "string"
                          },
                          "borderColor": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "fontStyle": {
                            "type": "string"
                          },
                          "fontWeight": {
                            "type": "string"
                          },
                          "textDecoration": {
                            "type": "string"
                          },
                          "color": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "backgroundColor": {
                            "anyOf": [
                              {},
                              {
                                "type": "string"
                              },
                              {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "id"
                                ]
                              }
                            ]
                          },
                          "margin": {
                            "type": "string"
                          },
                          "width": {
                            "type": "string"
                          },
                          "height": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "contentIconPath",
                          "borderColor",
                          "color",
                          "backgroundColor"
                        ]
                      }
                    },
                    "required": [
                      "isWholeLine",
                      "rangeBehavior",
                      "overviewRulerLane",
                      "backgroundColor",
                      "outlineColor",
                      "borderColor",
                      "color",
                      "gutterIconPath",
                      "overviewRulerColor"
                    ]
                  }
                },
                "required": [
                  "options"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.window.createTextEditorDecorationType.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "key": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "key"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/window/showNotebookDocument": {
      "post": {
        "operationId": "vscode.window.showNotebookDocument",
        "tags": [
          "vscode.window"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "document": {
                    "type": "object",
                    "properties": {
                      "uri": {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      },
                      "notebookType": {
                        "type": "string"
                      },
                      "version": {
                        "type": "number"
                      },
                      "isDirty": {
                        "anyOf": [
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "isUntitled": {
                        "anyOf": [
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "isClosed": {
                        "anyOf": [
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "metadata": {},
                      "cellCount": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "uri",
                      "notebookType",
                      "version",
                      "isDirty",
                      "isUntitled",
                      "isClosed",
                      "metadata",
                      "cellCount"
                    ]
                  },
                  "options": {
                    "type": "object",
                    "properties": {
                      "viewColumn": {
                        "anyOf": [
                          {},
                          {
                            "enum": [
                              -1
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              -2
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              1
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              2
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              3
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              4
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              5
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              6
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              7
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              8
                            ],
                            "type": "number"
                          },
                          {
                            "enum": [
                              9
                            ],
                            "type": "number"
                          }
                        ]
                      },
                      "preserveFocus": {
                        "anyOf": [
                          {},
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "preview": {
                        "anyOf": [
                          {},
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "selections": {
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "start": {
                              "type": "number"
                            },
                            "end": {
                              "type": "number"
                            },
                            "isEmpty": {
                              "anyOf": [
                                {
                                  "enum": [
                                    false
                                  ],
                                  "type": "boolean"
                                },
                                {
                                  "enum": [
                                    true
                                  ],
                                  "type": "boolean"
                                }
                              ]
                            }
                          },
                          "required": [
                            "start",
                            "end",
                            "isEmpty"
                          ]
                        }
                      }
                    },
                    "required": [
                      "viewColumn",
                      "preserveFocus",
                      "preview"
                    ]
                  }
                },
                "required": [
                  "document"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.window.showNotebookDocument.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "notebook": {
                      "type": "object",
                      "properties": {
                        "uri": {
                          "type": "object",
                          "properties": {
                            "scheme": {
                              "type": "string"
                            },
                            "authority": {
                              "type": "string"
                            },
                            "path": {
                              "type": "string"
                            },
                            "query": {
                              "type": "string"
                            },
                            "fragment": {
                              "type": "string"
                            },
                            "fsPath": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "scheme",
                            "authority",
                            "path",
                            "query",
                            "fragment",
                            "fsPath"
                          ]
                        },
                        "notebookType": {
                          "type": "string"
                        },
                        "version": {
                          "type": "number"
                        },
                        "isDirty": {
                          "anyOf": [
                            {
                              "enum": [
                                false
                              ],
                              "type": "boolean"
                            },
                            {
                              "enum": [
                                true
                              ],
                              "type": "boolean"
                            }
                          ]
                        },
                        "isUntitled": {
                          "anyOf": [
                            {
                              "enum": [
                                false
                              ],
                              "type": "boolean"
                            },
                            {
                              "enum": [
                                true
                              ],
                              "type": "boolean"
                            }
                          ]
                        },
                        "isClosed": {
                          "anyOf": [
                            {
                              "enum": [
                                false
                              ],
                              "type": "boolean"
                            },
                            {
                              "enum": [
                                true
                              ],
                              "type": "boolean"
                            }
                          ]
                        },
                        "metadata": {},
                        "cellCount": {
                          "type": "number"
                        }
                      },
                      "required": [
                        "uri",
                        "notebookType",
                        "version",
                        "isDirty",
                        "isUntitled",
                        "isClosed",
                        "metadata",
                        "cellCount"
                      ]
                    },
                    "selection": {
                      "type": "object",
                      "properties": {
                        "start": {
                          "type": "number"
                        },
                        "end": {
                          "type": "number"
                        },
                        "isEmpty": {
                          "anyOf": [
                            {
                              "enum": [
                                false
                              ],
                              "type": "boolean"
                            },
                            {
                              "enum": [
                                true
                              ],
                              "type": "boolean"
                            }
                          ]
                        }
                      },
                      "required": [
                        "start",
                        "end",
                        "isEmpty"
                      ]
                    },
                    "selections": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "start": {
                            "type": "number"
                          },
                          "end": {
                            "type": "number"
                          },
                          "isEmpty": {
                            "anyOf": [
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          }
                        },
                        "required": [
                          "start",
                          "end",
                          "isEmpty"
                        ]
                      }
                    },
                    "visibleRanges": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "start": {
                            "type": "number"
                          },
                          "end": {
                            "type": "number"
                          },
                          "isEmpty": {
                            "anyOf": [
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          }
                        },
                        "required": [
                          "start",
                          "end",
                          "isEmpty"
                        ]
                      }
                    },
                    "viewColumn": {
                      "anyOf": [
                        {},
                        {
                          "enum": [
                            -1
                          ],
                          "type": "number"
                        },
                        {
                          "enum": [
                            -2
                          ],
                          "type": "number"
                        },
                        {
                          "enum": [
                            1
                          ],
                          "type": "number"
                        },
                        {
                          "enum": [
                            2
                          ],
                          "type": "number"
                        },
                        {
                          "enum": [
                            3
                          ],
                          "type": "number"
                        },
                        {
                          "enum": [
                            4
                          ],
                          "type": "number"
                        },
                        {
                          "enum": [
                            5
                          ],
                          "type": "number"
                        },
                        {
                          "enum": [
                            6
                          ],
                          "type": "number"
                        },
                        {
                          "enum": [
                            7
                          ],
                          "type": "number"
                        },
                        {
                          "enum": [
                            8
                          ],
                          "type": "number"
                        },
                        {
                          "enum": [
                            9
                          ],
                          "type": "number"
                        }
                      ]
                    }
                  },
                  "required": [
                    "notebook",
                    "selection",
                    "selections",
                    "visibleRanges",
                    "viewColumn"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/window/showOpenDialog": {
      "post": {
        "operationId": "vscode.window.showOpenDialog",
        "tags": [
          "vscode.window"
        ],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "options": {
                    "type": "object",
                    "properties": {
                      "defaultUri": {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      },
                      "openLabel": {
                        "type": "string"
                      },
                      "canSelectFiles": {
                        "anyOf": [
                          {},
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "canSelectFolders": {
                        "anyOf": [
                          {},
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "canSelectMany": {
                        "anyOf": [
                          {},
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      },
                      "filters": {},
                      "title": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "canSelectFiles",
                      "canSelectFolders",
                      "canSelectMany"
                    ]
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.window.showOpenDialog.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  }
                }
              }
            }
          }
        }
      }
    },
    "/vscode/window/showSaveDialog": {
      "post": {
        "operationId": "vscode.window.showSaveDialog",
        "tags": [
          "vscode.window"
        ],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "options": {
                    "type": "object",
                    "properties": {
                      "defaultUri": {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      },
                      "saveLabel": {
                        "type": "string"
                      },
                      "filters": {},
                      "title": {
                        "type": "string"
                      }
                    }
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.window.showSaveDialog.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "scheme": {
                      "type": "string"
                    },
                    "authority": {
                      "type": "string"
                    },
                    "path": {
                      "type": "string"
                    },
                    "query": {
                      "type": "string"
                    },
                    "fragment": {
                      "type": "string"
                    },
                    "fsPath": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "scheme",
                    "authority",
                    "path",
                    "query",
                    "fragment",
                    "fsPath"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/window/showWorkspaceFolderPick": {
      "post": {
        "operationId": "vscode.window.showWorkspaceFolderPick",
        "tags": [
          "vscode.window"
        ],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "options": {
                    "type": "object",
                    "properties": {
                      "placeHolder": {
                        "type": "string"
                      },
                      "ignoreFocusOut": {
                        "anyOf": [
                          {},
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      }
                    },
                    "required": [
                      "ignoreFocusOut"
                    ]
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.window.showWorkspaceFolderPick.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "uri": {
                      "type": "object",
                      "properties": {
                        "scheme": {
                          "type": "string"
                        },
                        "authority": {
                          "type": "string"
                        },
                        "path": {
                          "type": "string"
                        },
                        "query": {
                          "type": "string"
                        },
                        "fragment": {
                          "type": "string"
                        },
                        "fsPath": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "scheme",
                        "authority",
                        "path",
                        "query",
                        "fragment",
                        "fsPath"
                      ]
                    },
                    "name": {
                      "type": "string"
                    },
                    "index": {
                      "type": "number"
                    }
                  },
                  "required": [
                    "uri",
                    "name",
                    "index"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/workspace/asRelativePath": {
      "post": {
        "operationId": "vscode.workspace.asRelativePath",
        "tags": [
          "vscode.workspace"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "pathOrUri": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      }
                    ]
                  },
                  "includeWorkspaceFolder": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  }
                },
                "required": [
                  "pathOrUri"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.workspace.asRelativePath.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "string"
                }
              }
            }
          }
        }
      }
    },
    "/vscode/workspace/createFileSystemWatcher": {
      "post": {
        "operationId": "vscode.workspace.createFileSystemWatcher",
        "tags": [
          "vscode.workspace"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "globPattern": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "baseUri": {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          },
                          "base": {
                            "type": "string"
                          },
                          "pattern": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "baseUri",
                          "base",
                          "pattern"
                        ]
                      }
                    ]
                  },
                  "ignoreCreateEvents": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  },
                  "ignoreChangeEvents": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  },
                  "ignoreDeleteEvents": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  }
                },
                "required": [
                  "globPattern"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.workspace.createFileSystemWatcher.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "ignoreCreateEvents": {
                      "anyOf": [
                        {
                          "enum": [
                            false
                          ],
                          "type": "boolean"
                        },
                        {
                          "enum": [
                            true
                          ],
                          "type": "boolean"
                        }
                      ]
                    },
                    "ignoreChangeEvents": {
                      "anyOf": [
                        {
                          "enum": [
                            false
                          ],
                          "type": "boolean"
                        },
                        {
                          "enum": [
                            true
                          ],
                          "type": "boolean"
                        }
                      ]
                    },
                    "ignoreDeleteEvents": {
                      "anyOf": [
                        {
                          "enum": [
                            false
                          ],
                          "type": "boolean"
                        },
                        {
                          "enum": [
                            true
                          ],
                          "type": "boolean"
                        }
                      ]
                    }
                  },
                  "required": [
                    "ignoreCreateEvents",
                    "ignoreChangeEvents",
                    "ignoreDeleteEvents"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/workspace/findFiles": {
      "post": {
        "operationId": "vscode.workspace.findFiles",
        "tags": [
          "vscode.workspace"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "include": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "baseUri": {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          },
                          "base": {
                            "type": "string"
                          },
                          "pattern": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "baseUri",
                          "base",
                          "pattern"
                        ]
                      }
                    ]
                  },
                  "exclude": {
                    "anyOf": [
                      {},
                      {
                        "nullable": true
                      },
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "baseUri": {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          },
                          "base": {
                            "type": "string"
                          },
                          "pattern": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "baseUri",
                          "base",
                          "pattern"
                        ]
                      }
                    ]
                  },
                  "maxResults": {
                    "type": "number"
                  },
                  "token": {
                    "type": "object",
                    "properties": {
                      "isCancellationRequested": {
                        "anyOf": [
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      }
                    },
                    "required": [
                      "isCancellationRequested"
                    ]
                  }
                },
                "required": [
                  "include"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.workspace.findFiles.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  }
                }
              }
            }
          }
        }
      }
    },
    "/vscode/workspace/getConfiguration": {
      "post": {
        "operationId": "vscode.workspace.getConfiguration",
        "tags": [
          "vscode.workspace"
        ],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "section": {
                    "type": "string"
                  },
                  "scope": {
                    "anyOf": [
                      {},
                      {
                        "nullable": true
                      },
                      {
                        "type": "object",
                        "properties": {
                          "uri": {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          },
                          "name": {
                            "type": "string"
                          },
                          "index": {
                            "type": "number"
                          }
                        },
                        "required": [
                          "uri",
                          "name",
                          "index"
                        ]
                      },
                      {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      },
                      {
                        "type": "object",
                        "properties": {
                          "uri": {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          },
                          "fileName": {
                            "type": "string"
                          },
                          "isUntitled": {
                            "anyOf": [
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          },
                          "languageId": {
                            "type": "string"
                          },
                          "encoding": {
                            "type": "string"
                          },
                          "version": {
                            "type": "number"
                          },
                          "isDirty": {
                            "anyOf": [
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          },
                          "isClosed": {
                            "anyOf": [
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          },
                          "eol": {
                            "anyOf": [
                              {
                                "enum": [
                                  1
                                ],
                                "type": "number"
                              },
                              {
                                "enum": [
                                  2
                                ],
                                "type": "number"
                              }
                            ]
                          },
                          "lineCount": {
                            "type": "number"
                          }
                        },
                        "required": [
                          "uri",
                          "fileName",
                          "isUntitled",
                          "languageId",
                          "encoding",
                          "version",
                          "isDirty",
                          "isClosed",
                          "eol",
                          "lineCount"
                        ]
                      },
                      {
                        "type": "object",
                        "properties": {
                          "uri": {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          },
                          "languageId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "languageId"
                        ]
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.workspace.getConfiguration.",
            "content": {
              "application/json": {
                "schema": {}
              }
            }
          }
        }
      }
    },
    "/vscode/workspace/getWorkspaceFolder": {
      "post": {
        "operationId": "vscode.workspace.getWorkspaceFolder",
        "tags": [
          "vscode.workspace"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "uri": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  }
                },
                "required": [
                  "uri"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.workspace.getWorkspaceFolder.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "uri": {
                      "type": "object",
                      "properties": {
                        "scheme": {
                          "type": "string"
                        },
                        "authority": {
                          "type": "string"
                        },
                        "path": {
                          "type": "string"
                        },
                        "query": {
                          "type": "string"
                        },
                        "fragment": {
                          "type": "string"
                        },
                        "fsPath": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "scheme",
                        "authority",
                        "path",
                        "query",
                        "fragment",
                        "fsPath"
                      ]
                    },
                    "name": {
                      "type": "string"
                    },
                    "index": {
                      "type": "number"
                    }
                  },
                  "required": [
                    "uri",
                    "name",
                    "index"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/workspace/save": {
      "post": {
        "operationId": "vscode.workspace.save",
        "tags": [
          "vscode.workspace"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "uri": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  }
                },
                "required": [
                  "uri"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.workspace.save.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "scheme": {
                      "type": "string"
                    },
                    "authority": {
                      "type": "string"
                    },
                    "path": {
                      "type": "string"
                    },
                    "query": {
                      "type": "string"
                    },
                    "fragment": {
                      "type": "string"
                    },
                    "fsPath": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "scheme",
                    "authority",
                    "path",
                    "query",
                    "fragment",
                    "fsPath"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/workspace/saveAll": {
      "post": {
        "operationId": "vscode.workspace.saveAll",
        "tags": [
          "vscode.workspace"
        ],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "includeUntitled": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.workspace.saveAll.",
            "content": {
              "application/json": {
                "schema": {
                  "anyOf": [
                    {
                      "enum": [
                        false
                      ],
                      "type": "boolean"
                    },
                    {
                      "enum": [
                        true
                      ],
                      "type": "boolean"
                    }
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/workspace/saveAs": {
      "post": {
        "operationId": "vscode.workspace.saveAs",
        "tags": [
          "vscode.workspace"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "uri": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  }
                },
                "required": [
                  "uri"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.workspace.saveAs.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "scheme": {
                      "type": "string"
                    },
                    "authority": {
                      "type": "string"
                    },
                    "path": {
                      "type": "string"
                    },
                    "query": {
                      "type": "string"
                    },
                    "fragment": {
                      "type": "string"
                    },
                    "fsPath": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "scheme",
                    "authority",
                    "path",
                    "query",
                    "fragment",
                    "fsPath"
                  ]
                }
              }
            }
          }
        }
      }
    },
    "/vscode/workspace/updateWorkspaceFolders": {
      "post": {
        "operationId": "vscode.workspace.updateWorkspaceFolders",
        "tags": [
          "vscode.workspace"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "start": {
                    "type": "number"
                  },
                  "deleteCount": {
                    "anyOf": [
                      {},
                      {
                        "nullable": true
                      },
                      {
                        "type": "number"
                      }
                    ]
                  },
                  "workspaceFoldersToAdd": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "uri": {
                          "type": "object",
                          "properties": {
                            "scheme": {
                              "type": "string"
                            },
                            "authority": {
                              "type": "string"
                            },
                            "path": {
                              "type": "string"
                            },
                            "query": {
                              "type": "string"
                            },
                            "fragment": {
                              "type": "string"
                            },
                            "fsPath": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "scheme",
                            "authority",
                            "path",
                            "query",
                            "fragment",
                            "fsPath"
                          ]
                        },
                        "name": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "uri"
                      ]
                    }
                  }
                },
                "required": [
                  "start",
                  "deleteCount"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Result of vscode.workspace.updateWorkspaceFolders.",
            "content": {
              "application/json": {
                "schema": {
                  "anyOf": [
                    {
                      "enum": [
                        false
                      ],
                      "type": "boolean"
                    },
                    {
                      "enum": [
                        true
                      ],
                      "type": "boolean"
                    }
                  ]
                }
              }
            }
          }
        }
      }
    }
  }
};

export const vscodeDocsHtml = "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <title>VS Code API Catalog: full proxy surface</title>\n    <style>\n      * { box-sizing: border-box; }\n      html, body { margin: 0; width: 100%; min-height: 100%; }\n      #scalar-root { min-height: 100vh; }\n    </style>\n    <script src=\"https://cdn.jsdelivr.net/npm/@scalar/api-reference\"></script>\n  </head>\n  <body>\n    <div id=\"scalar-root\"></div>\n    <script>\n      Scalar.createApiReference('#scalar-root', {\n        theme: 'default',\n        darkMode: window.matchMedia('(prefers-color-scheme: dark)').matches,\n        layout: 'modern',\n        showSidebar: true,\n        hideModels: true,\n        documentDownloadType: 'both',\n        hideTestRequestButton: true,\n        hideClientButton: true,\n        hiddenClients: true,\n        showOperationId: false,\n        showDeveloperTools: 'never',\n        metaData: { title: \"VS Code API Catalog: full proxy surface\" },\n        customCss: \"\\n\\t\\t.scalar-app .introduction-section h1,\\n\\t\\t.scalar-app .introduction-section p,\\n\\t\\t.scalar-app .introduction-section .badge,\\n\\t\\t.scalar-app .introduction-section .servers,\\n\\t\\t.scalar-app .introduction-section [data-testid=\\\"document-version\\\"] {\\n\\t\\t\\tdisplay: none !important;\\n\\t\\t}\\n\\n\\t\\t.scalar-app .references-header {\\n\\t\\t\\tdisplay: none !important;\\n\\t\\t}\\n\\n\\t\\t.scalar-app {\\n\\t\\t\\tmin-height: 100vh;\\n\\t\\t}\\n\\t\",\n        content: {\"openapi\":\"3.1.0\",\"info\":{\"title\":\"VS Code API Catalog: full proxy surface\",\"version\":\"1.115.0\",\"description\":\"Static OpenAPI catalog generated from the typed VS Code proxy surface.\"},\"tags\":[{\"name\":\"vscode.authentication\"},{\"name\":\"vscode.commands\"},{\"name\":\"vscode.debug\"},{\"name\":\"vscode.env\"},{\"name\":\"vscode.extensions\"},{\"name\":\"vscode.languages\"},{\"name\":\"vscode.lm\"},{\"name\":\"vscode.window\"},{\"name\":\"vscode.workspace\"}],\"paths\":{\"/vscode/authentication/getAccounts\":{\"post\":{\"operationId\":\"vscode.authentication.getAccounts\",\"tags\":[\"vscode.authentication\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"providerId\":{\"type\":\"string\"}},\"required\":[\"providerId\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.authentication.getAccounts.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"},\"label\":{\"type\":\"string\"}},\"required\":[\"id\",\"label\"]}}}}}}}},\"/vscode/commands/executeCommand\":{\"post\":{\"operationId\":\"vscode.commands.executeCommand\",\"tags\":[\"vscode.commands\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"command\":{\"type\":\"string\"},\"rest\":{\"type\":\"array\",\"items\":{}}},\"required\":[\"command\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.commands.executeCommand.\",\"content\":{\"application/json\":{\"schema\":{}}}}}}},\"/vscode/commands/getCommands\":{\"post\":{\"operationId\":\"vscode.commands.getCommands\",\"tags\":[\"vscode.commands\"],\"requestBody\":{\"required\":false,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"filterInternal\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}}}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.commands.getCommands.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}}}}}}}},\"/vscode/debug/addBreakpoints\":{\"post\":{\"operationId\":\"vscode.debug.addBreakpoints\",\"tags\":[\"vscode.debug\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"breakpoints\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"},\"enabled\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"condition\":{\"type\":\"string\"},\"hitCondition\":{\"type\":\"string\"},\"logMessage\":{\"type\":\"string\"}},\"required\":[\"id\",\"enabled\"]}}},\"required\":[\"breakpoints\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.debug.addBreakpoints.\",\"content\":{\"application/json\":{\"schema\":{}}}}}}},\"/vscode/debug/removeBreakpoints\":{\"post\":{\"operationId\":\"vscode.debug.removeBreakpoints\",\"tags\":[\"vscode.debug\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"breakpoints\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"},\"enabled\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"condition\":{\"type\":\"string\"},\"hitCondition\":{\"type\":\"string\"},\"logMessage\":{\"type\":\"string\"}},\"required\":[\"id\",\"enabled\"]}}},\"required\":[\"breakpoints\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.debug.removeBreakpoints.\",\"content\":{\"application/json\":{\"schema\":{}}}}}}},\"/vscode/debug/startDebugging\":{\"post\":{\"operationId\":\"vscode.debug.startDebugging\",\"tags\":[\"vscode.debug\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"folder\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"name\":{\"type\":\"string\"},\"index\":{\"type\":\"number\"}},\"required\":[\"uri\",\"name\",\"index\"]},\"nameOrConfiguration\":{\"anyOf\":[{\"type\":\"string\"},{}]},\"parentSessionOrOptions\":{\"anyOf\":[{},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"},\"type\":{\"type\":\"string\"},\"parentSession\":{},\"name\":{\"type\":\"string\"},\"workspaceFolder\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"name\":{\"type\":\"string\"},\"index\":{\"type\":\"number\"}},\"required\":[\"uri\",\"name\",\"index\"]},\"configuration\":{}},\"required\":[\"id\",\"type\",\"name\",\"configuration\"]},{\"type\":\"object\",\"properties\":{\"parentSession\":{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"},\"type\":{\"type\":\"string\"},\"parentSession\":{},\"name\":{\"type\":\"string\"},\"workspaceFolder\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"name\":{\"type\":\"string\"},\"index\":{\"type\":\"number\"}},\"required\":[\"uri\",\"name\",\"index\"]},\"configuration\":{}},\"required\":[\"id\",\"type\",\"parentSession\",\"name\",\"configuration\"]},\"lifecycleManagedByParent\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"consoleMode\":{\"anyOf\":[{},{\"enum\":[0],\"type\":\"number\"},{\"enum\":[1],\"type\":\"number\"}]},\"noDebug\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"compact\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"suppressSaveBeforeStart\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"suppressDebugToolbar\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"suppressDebugStatusbar\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"suppressDebugView\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"testRun\":{\"type\":\"object\",\"properties\":{\"name\":{\"type\":\"string\"},\"token\":{\"type\":\"object\",\"properties\":{\"isCancellationRequested\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}},\"required\":[\"isCancellationRequested\"]},\"isPersisted\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}},\"required\":[\"token\",\"isPersisted\"]}},\"required\":[\"lifecycleManagedByParent\",\"consoleMode\",\"noDebug\",\"compact\",\"suppressSaveBeforeStart\",\"suppressDebugToolbar\",\"suppressDebugStatusbar\",\"suppressDebugView\"]}]}},\"required\":[\"nameOrConfiguration\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.debug.startDebugging.\",\"content\":{\"application/json\":{\"schema\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}}}}}}},\"/vscode/debug/stopDebugging\":{\"post\":{\"operationId\":\"vscode.debug.stopDebugging\",\"tags\":[\"vscode.debug\"],\"requestBody\":{\"required\":false,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"session\":{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"},\"type\":{\"type\":\"string\"},\"parentSession\":{},\"name\":{\"type\":\"string\"},\"workspaceFolder\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"name\":{\"type\":\"string\"},\"index\":{\"type\":\"number\"}},\"required\":[\"uri\",\"name\",\"index\"]},\"configuration\":{}},\"required\":[\"id\",\"type\",\"parentSession\",\"name\",\"configuration\"]}}}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.debug.stopDebugging.\",\"content\":{\"application/json\":{\"schema\":{}}}}}}},\"/vscode/env/asExternalUri\":{\"post\":{\"operationId\":\"vscode.env.asExternalUri\",\"tags\":[\"vscode.env\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"target\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}},\"required\":[\"target\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.env.asExternalUri.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}}}}}}},\"/vscode/env/openExternal\":{\"post\":{\"operationId\":\"vscode.env.openExternal\",\"tags\":[\"vscode.env\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"target\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}},\"required\":[\"target\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.env.openExternal.\",\"content\":{\"application/json\":{\"schema\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}}}}}}},\"/vscode/extensions/getExtension\":{\"post\":{\"operationId\":\"vscode.extensions.getExtension\",\"tags\":[\"vscode.extensions\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"extensionId\":{\"type\":\"string\"}},\"required\":[\"extensionId\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.extensions.getExtension.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"},\"extensionUri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"extensionPath\":{\"type\":\"string\"},\"isActive\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"packageJSON\":{},\"extensionKind\":{\"anyOf\":[{\"enum\":[1],\"type\":\"number\"},{\"enum\":[2],\"type\":\"number\"}]},\"exports\":{}},\"required\":[\"id\",\"extensionUri\",\"extensionPath\",\"isActive\",\"packageJSON\",\"extensionKind\",\"exports\"]}}}}}}},\"/vscode/languages/createDiagnosticCollection\":{\"post\":{\"operationId\":\"vscode.languages.createDiagnosticCollection\",\"tags\":[\"vscode.languages\"],\"requestBody\":{\"required\":false,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"name\":{\"type\":\"string\"}}}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.languages.createDiagnosticCollection.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"name\":{\"type\":\"string\"}},\"required\":[\"name\"]}}}}}}},\"/vscode/languages/getLanguages\":{\"post\":{\"operationId\":\"vscode.languages.getLanguages\",\"tags\":[\"vscode.languages\"],\"requestBody\":{\"required\":false,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\"}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.languages.getLanguages.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}}}}}}}},\"/vscode/languages/match\":{\"post\":{\"operationId\":\"vscode.languages.match\",\"tags\":[\"vscode.languages\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"selector\":{\"anyOf\":[{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"language\":{\"type\":\"string\"},\"notebookType\":{\"type\":\"string\"},\"scheme\":{\"type\":\"string\"},\"pattern\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"baseUri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"base\":{\"type\":\"string\"},\"pattern\":{\"type\":\"string\"}},\"required\":[\"baseUri\",\"base\",\"pattern\"]}]}},\"required\":[\"pattern\"]},{\"type\":\"array\",\"items\":{\"anyOf\":[{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"language\":{\"type\":\"string\"},\"notebookType\":{\"type\":\"string\"},\"scheme\":{\"type\":\"string\"},\"pattern\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"baseUri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"base\":{\"type\":\"string\"},\"pattern\":{\"type\":\"string\"}},\"required\":[\"baseUri\",\"base\",\"pattern\"]}]}},\"required\":[\"pattern\"]}]}}]},\"document\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"fileName\":{\"type\":\"string\"},\"isUntitled\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"languageId\":{\"type\":\"string\"},\"encoding\":{\"type\":\"string\"},\"version\":{\"type\":\"number\"},\"isDirty\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"isClosed\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"eol\":{\"anyOf\":[{\"enum\":[1],\"type\":\"number\"},{\"enum\":[2],\"type\":\"number\"}]},\"lineCount\":{\"type\":\"number\"}},\"required\":[\"uri\",\"fileName\",\"isUntitled\",\"languageId\",\"encoding\",\"version\",\"isDirty\",\"isClosed\",\"eol\",\"lineCount\"]}},\"required\":[\"selector\",\"document\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.languages.match.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"number\"}}}}}}},\"/vscode/languages/setTextDocumentLanguage\":{\"post\":{\"operationId\":\"vscode.languages.setTextDocumentLanguage\",\"tags\":[\"vscode.languages\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"document\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"fileName\":{\"type\":\"string\"},\"isUntitled\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"languageId\":{\"type\":\"string\"},\"encoding\":{\"type\":\"string\"},\"version\":{\"type\":\"number\"},\"isDirty\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"isClosed\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"eol\":{\"anyOf\":[{\"enum\":[1],\"type\":\"number\"},{\"enum\":[2],\"type\":\"number\"}]},\"lineCount\":{\"type\":\"number\"}},\"required\":[\"uri\",\"fileName\",\"isUntitled\",\"languageId\",\"encoding\",\"version\",\"isDirty\",\"isClosed\",\"eol\",\"lineCount\"]},\"languageId\":{\"type\":\"string\"}},\"required\":[\"document\",\"languageId\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.languages.setTextDocumentLanguage.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"fileName\":{\"type\":\"string\"},\"isUntitled\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"languageId\":{\"type\":\"string\"},\"encoding\":{\"type\":\"string\"},\"version\":{\"type\":\"number\"},\"isDirty\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"isClosed\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"eol\":{\"anyOf\":[{\"enum\":[1],\"type\":\"number\"},{\"enum\":[2],\"type\":\"number\"}]},\"lineCount\":{\"type\":\"number\"}},\"required\":[\"uri\",\"fileName\",\"isUntitled\",\"languageId\",\"encoding\",\"version\",\"isDirty\",\"isClosed\",\"eol\",\"lineCount\"]}}}}}}},\"/vscode/lm/selectChatModels\":{\"post\":{\"operationId\":\"vscode.lm.selectChatModels\",\"tags\":[\"vscode.lm\"],\"requestBody\":{\"required\":false,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"selector\":{\"type\":\"object\",\"properties\":{\"vendor\":{\"type\":\"string\"},\"family\":{\"type\":\"string\"},\"version\":{\"type\":\"string\"},\"id\":{\"type\":\"string\"}}}}}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.lm.selectChatModels.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"properties\":{\"name\":{\"type\":\"string\"},\"id\":{\"type\":\"string\"},\"vendor\":{\"type\":\"string\"},\"family\":{\"type\":\"string\"},\"version\":{\"type\":\"string\"},\"maxInputTokens\":{\"type\":\"number\"}},\"required\":[\"name\",\"id\",\"vendor\",\"family\",\"version\",\"maxInputTokens\"]}}}}}}}},\"/vscode/window/createTextEditorDecorationType\":{\"post\":{\"operationId\":\"vscode.window.createTextEditorDecorationType\",\"tags\":[\"vscode.window\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"options\":{\"type\":\"object\",\"properties\":{\"isWholeLine\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"rangeBehavior\":{\"anyOf\":[{},{\"enum\":[0],\"type\":\"number\"},{\"enum\":[1],\"type\":\"number\"},{\"enum\":[2],\"type\":\"number\"},{\"enum\":[3],\"type\":\"number\"}]},\"overviewRulerLane\":{\"anyOf\":[{},{\"enum\":[1],\"type\":\"number\"},{\"enum\":[2],\"type\":\"number\"},{\"enum\":[4],\"type\":\"number\"},{\"enum\":[7],\"type\":\"number\"}]},\"light\":{\"type\":\"object\",\"properties\":{\"backgroundColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"outline\":{\"type\":\"string\"},\"outlineColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"outlineStyle\":{\"type\":\"string\"},\"outlineWidth\":{\"type\":\"string\"},\"border\":{\"type\":\"string\"},\"borderColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"borderRadius\":{\"type\":\"string\"},\"borderSpacing\":{\"type\":\"string\"},\"borderStyle\":{\"type\":\"string\"},\"borderWidth\":{\"type\":\"string\"},\"fontStyle\":{\"type\":\"string\"},\"fontWeight\":{\"type\":\"string\"},\"textDecoration\":{\"type\":\"string\"},\"cursor\":{\"type\":\"string\"},\"color\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"opacity\":{\"type\":\"string\"},\"letterSpacing\":{\"type\":\"string\"},\"gutterIconPath\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}]},\"gutterIconSize\":{\"type\":\"string\"},\"overviewRulerColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"before\":{\"type\":\"object\",\"properties\":{\"contentText\":{\"type\":\"string\"},\"contentIconPath\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}]},\"border\":{\"type\":\"string\"},\"borderColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"fontStyle\":{\"type\":\"string\"},\"fontWeight\":{\"type\":\"string\"},\"textDecoration\":{\"type\":\"string\"},\"color\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"backgroundColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"margin\":{\"type\":\"string\"},\"width\":{\"type\":\"string\"},\"height\":{\"type\":\"string\"}},\"required\":[\"contentIconPath\",\"borderColor\",\"color\",\"backgroundColor\"]},\"after\":{\"type\":\"object\",\"properties\":{\"contentText\":{\"type\":\"string\"},\"contentIconPath\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}]},\"border\":{\"type\":\"string\"},\"borderColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"fontStyle\":{\"type\":\"string\"},\"fontWeight\":{\"type\":\"string\"},\"textDecoration\":{\"type\":\"string\"},\"color\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"backgroundColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"margin\":{\"type\":\"string\"},\"width\":{\"type\":\"string\"},\"height\":{\"type\":\"string\"}},\"required\":[\"contentIconPath\",\"borderColor\",\"color\",\"backgroundColor\"]}},\"required\":[\"backgroundColor\",\"outlineColor\",\"borderColor\",\"color\",\"gutterIconPath\",\"overviewRulerColor\"]},\"dark\":{\"type\":\"object\",\"properties\":{\"backgroundColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"outline\":{\"type\":\"string\"},\"outlineColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"outlineStyle\":{\"type\":\"string\"},\"outlineWidth\":{\"type\":\"string\"},\"border\":{\"type\":\"string\"},\"borderColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"borderRadius\":{\"type\":\"string\"},\"borderSpacing\":{\"type\":\"string\"},\"borderStyle\":{\"type\":\"string\"},\"borderWidth\":{\"type\":\"string\"},\"fontStyle\":{\"type\":\"string\"},\"fontWeight\":{\"type\":\"string\"},\"textDecoration\":{\"type\":\"string\"},\"cursor\":{\"type\":\"string\"},\"color\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"opacity\":{\"type\":\"string\"},\"letterSpacing\":{\"type\":\"string\"},\"gutterIconPath\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}]},\"gutterIconSize\":{\"type\":\"string\"},\"overviewRulerColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"before\":{\"type\":\"object\",\"properties\":{\"contentText\":{\"type\":\"string\"},\"contentIconPath\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}]},\"border\":{\"type\":\"string\"},\"borderColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"fontStyle\":{\"type\":\"string\"},\"fontWeight\":{\"type\":\"string\"},\"textDecoration\":{\"type\":\"string\"},\"color\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"backgroundColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"margin\":{\"type\":\"string\"},\"width\":{\"type\":\"string\"},\"height\":{\"type\":\"string\"}},\"required\":[\"contentIconPath\",\"borderColor\",\"color\",\"backgroundColor\"]},\"after\":{\"type\":\"object\",\"properties\":{\"contentText\":{\"type\":\"string\"},\"contentIconPath\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}]},\"border\":{\"type\":\"string\"},\"borderColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"fontStyle\":{\"type\":\"string\"},\"fontWeight\":{\"type\":\"string\"},\"textDecoration\":{\"type\":\"string\"},\"color\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"backgroundColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"margin\":{\"type\":\"string\"},\"width\":{\"type\":\"string\"},\"height\":{\"type\":\"string\"}},\"required\":[\"contentIconPath\",\"borderColor\",\"color\",\"backgroundColor\"]}},\"required\":[\"backgroundColor\",\"outlineColor\",\"borderColor\",\"color\",\"gutterIconPath\",\"overviewRulerColor\"]},\"backgroundColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"outline\":{\"type\":\"string\"},\"outlineColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"outlineStyle\":{\"type\":\"string\"},\"outlineWidth\":{\"type\":\"string\"},\"border\":{\"type\":\"string\"},\"borderColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"borderRadius\":{\"type\":\"string\"},\"borderSpacing\":{\"type\":\"string\"},\"borderStyle\":{\"type\":\"string\"},\"borderWidth\":{\"type\":\"string\"},\"fontStyle\":{\"type\":\"string\"},\"fontWeight\":{\"type\":\"string\"},\"textDecoration\":{\"type\":\"string\"},\"cursor\":{\"type\":\"string\"},\"color\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"opacity\":{\"type\":\"string\"},\"letterSpacing\":{\"type\":\"string\"},\"gutterIconPath\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}]},\"gutterIconSize\":{\"type\":\"string\"},\"overviewRulerColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"before\":{\"type\":\"object\",\"properties\":{\"contentText\":{\"type\":\"string\"},\"contentIconPath\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}]},\"border\":{\"type\":\"string\"},\"borderColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"fontStyle\":{\"type\":\"string\"},\"fontWeight\":{\"type\":\"string\"},\"textDecoration\":{\"type\":\"string\"},\"color\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"backgroundColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"margin\":{\"type\":\"string\"},\"width\":{\"type\":\"string\"},\"height\":{\"type\":\"string\"}},\"required\":[\"contentIconPath\",\"borderColor\",\"color\",\"backgroundColor\"]},\"after\":{\"type\":\"object\",\"properties\":{\"contentText\":{\"type\":\"string\"},\"contentIconPath\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}]},\"border\":{\"type\":\"string\"},\"borderColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"fontStyle\":{\"type\":\"string\"},\"fontWeight\":{\"type\":\"string\"},\"textDecoration\":{\"type\":\"string\"},\"color\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"backgroundColor\":{\"anyOf\":[{},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}]},\"margin\":{\"type\":\"string\"},\"width\":{\"type\":\"string\"},\"height\":{\"type\":\"string\"}},\"required\":[\"contentIconPath\",\"borderColor\",\"color\",\"backgroundColor\"]}},\"required\":[\"isWholeLine\",\"rangeBehavior\",\"overviewRulerLane\",\"backgroundColor\",\"outlineColor\",\"borderColor\",\"color\",\"gutterIconPath\",\"overviewRulerColor\"]}},\"required\":[\"options\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.window.createTextEditorDecorationType.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"key\":{\"type\":\"string\"}},\"required\":[\"key\"]}}}}}}},\"/vscode/window/showNotebookDocument\":{\"post\":{\"operationId\":\"vscode.window.showNotebookDocument\",\"tags\":[\"vscode.window\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"document\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"notebookType\":{\"type\":\"string\"},\"version\":{\"type\":\"number\"},\"isDirty\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"isUntitled\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"isClosed\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"metadata\":{},\"cellCount\":{\"type\":\"number\"}},\"required\":[\"uri\",\"notebookType\",\"version\",\"isDirty\",\"isUntitled\",\"isClosed\",\"metadata\",\"cellCount\"]},\"options\":{\"type\":\"object\",\"properties\":{\"viewColumn\":{\"anyOf\":[{},{\"enum\":[-1],\"type\":\"number\"},{\"enum\":[-2],\"type\":\"number\"},{\"enum\":[1],\"type\":\"number\"},{\"enum\":[2],\"type\":\"number\"},{\"enum\":[3],\"type\":\"number\"},{\"enum\":[4],\"type\":\"number\"},{\"enum\":[5],\"type\":\"number\"},{\"enum\":[6],\"type\":\"number\"},{\"enum\":[7],\"type\":\"number\"},{\"enum\":[8],\"type\":\"number\"},{\"enum\":[9],\"type\":\"number\"}]},\"preserveFocus\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"preview\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"selections\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"properties\":{\"start\":{\"type\":\"number\"},\"end\":{\"type\":\"number\"},\"isEmpty\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}},\"required\":[\"start\",\"end\",\"isEmpty\"]}}},\"required\":[\"viewColumn\",\"preserveFocus\",\"preview\"]}},\"required\":[\"document\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.window.showNotebookDocument.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"notebook\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"notebookType\":{\"type\":\"string\"},\"version\":{\"type\":\"number\"},\"isDirty\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"isUntitled\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"isClosed\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"metadata\":{},\"cellCount\":{\"type\":\"number\"}},\"required\":[\"uri\",\"notebookType\",\"version\",\"isDirty\",\"isUntitled\",\"isClosed\",\"metadata\",\"cellCount\"]},\"selection\":{\"type\":\"object\",\"properties\":{\"start\":{\"type\":\"number\"},\"end\":{\"type\":\"number\"},\"isEmpty\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}},\"required\":[\"start\",\"end\",\"isEmpty\"]},\"selections\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"properties\":{\"start\":{\"type\":\"number\"},\"end\":{\"type\":\"number\"},\"isEmpty\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}},\"required\":[\"start\",\"end\",\"isEmpty\"]}},\"visibleRanges\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"properties\":{\"start\":{\"type\":\"number\"},\"end\":{\"type\":\"number\"},\"isEmpty\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}},\"required\":[\"start\",\"end\",\"isEmpty\"]}},\"viewColumn\":{\"anyOf\":[{},{\"enum\":[-1],\"type\":\"number\"},{\"enum\":[-2],\"type\":\"number\"},{\"enum\":[1],\"type\":\"number\"},{\"enum\":[2],\"type\":\"number\"},{\"enum\":[3],\"type\":\"number\"},{\"enum\":[4],\"type\":\"number\"},{\"enum\":[5],\"type\":\"number\"},{\"enum\":[6],\"type\":\"number\"},{\"enum\":[7],\"type\":\"number\"},{\"enum\":[8],\"type\":\"number\"},{\"enum\":[9],\"type\":\"number\"}]}},\"required\":[\"notebook\",\"selection\",\"selections\",\"visibleRanges\",\"viewColumn\"]}}}}}}},\"/vscode/window/showOpenDialog\":{\"post\":{\"operationId\":\"vscode.window.showOpenDialog\",\"tags\":[\"vscode.window\"],\"requestBody\":{\"required\":false,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"options\":{\"type\":\"object\",\"properties\":{\"defaultUri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"openLabel\":{\"type\":\"string\"},\"canSelectFiles\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"canSelectFolders\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"canSelectMany\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"filters\":{},\"title\":{\"type\":\"string\"}},\"required\":[\"canSelectFiles\",\"canSelectFolders\",\"canSelectMany\"]}}}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.window.showOpenDialog.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}}}}}}}},\"/vscode/window/showSaveDialog\":{\"post\":{\"operationId\":\"vscode.window.showSaveDialog\",\"tags\":[\"vscode.window\"],\"requestBody\":{\"required\":false,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"options\":{\"type\":\"object\",\"properties\":{\"defaultUri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"saveLabel\":{\"type\":\"string\"},\"filters\":{},\"title\":{\"type\":\"string\"}}}}}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.window.showSaveDialog.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}}}}}}},\"/vscode/window/showWorkspaceFolderPick\":{\"post\":{\"operationId\":\"vscode.window.showWorkspaceFolderPick\",\"tags\":[\"vscode.window\"],\"requestBody\":{\"required\":false,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"options\":{\"type\":\"object\",\"properties\":{\"placeHolder\":{\"type\":\"string\"},\"ignoreFocusOut\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}},\"required\":[\"ignoreFocusOut\"]}}}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.window.showWorkspaceFolderPick.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"name\":{\"type\":\"string\"},\"index\":{\"type\":\"number\"}},\"required\":[\"uri\",\"name\",\"index\"]}}}}}}},\"/vscode/workspace/asRelativePath\":{\"post\":{\"operationId\":\"vscode.workspace.asRelativePath\",\"tags\":[\"vscode.workspace\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"pathOrUri\":{\"anyOf\":[{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}]},\"includeWorkspaceFolder\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}},\"required\":[\"pathOrUri\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.workspace.asRelativePath.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"string\"}}}}}}},\"/vscode/workspace/createFileSystemWatcher\":{\"post\":{\"operationId\":\"vscode.workspace.createFileSystemWatcher\",\"tags\":[\"vscode.workspace\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"globPattern\":{\"anyOf\":[{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"baseUri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"base\":{\"type\":\"string\"},\"pattern\":{\"type\":\"string\"}},\"required\":[\"baseUri\",\"base\",\"pattern\"]}]},\"ignoreCreateEvents\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"ignoreChangeEvents\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"ignoreDeleteEvents\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}},\"required\":[\"globPattern\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.workspace.createFileSystemWatcher.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"ignoreCreateEvents\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"ignoreChangeEvents\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"ignoreDeleteEvents\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}},\"required\":[\"ignoreCreateEvents\",\"ignoreChangeEvents\",\"ignoreDeleteEvents\"]}}}}}}},\"/vscode/workspace/findFiles\":{\"post\":{\"operationId\":\"vscode.workspace.findFiles\",\"tags\":[\"vscode.workspace\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"include\":{\"anyOf\":[{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"baseUri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"base\":{\"type\":\"string\"},\"pattern\":{\"type\":\"string\"}},\"required\":[\"baseUri\",\"base\",\"pattern\"]}]},\"exclude\":{\"anyOf\":[{},{\"nullable\":true},{\"type\":\"string\"},{\"type\":\"object\",\"properties\":{\"baseUri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"base\":{\"type\":\"string\"},\"pattern\":{\"type\":\"string\"}},\"required\":[\"baseUri\",\"base\",\"pattern\"]}]},\"maxResults\":{\"type\":\"number\"},\"token\":{\"type\":\"object\",\"properties\":{\"isCancellationRequested\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}},\"required\":[\"isCancellationRequested\"]}},\"required\":[\"include\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.workspace.findFiles.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}}}}}}}},\"/vscode/workspace/getConfiguration\":{\"post\":{\"operationId\":\"vscode.workspace.getConfiguration\",\"tags\":[\"vscode.workspace\"],\"requestBody\":{\"required\":false,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"section\":{\"type\":\"string\"},\"scope\":{\"anyOf\":[{},{\"nullable\":true},{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"name\":{\"type\":\"string\"},\"index\":{\"type\":\"number\"}},\"required\":[\"uri\",\"name\",\"index\"]},{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"fileName\":{\"type\":\"string\"},\"isUntitled\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"languageId\":{\"type\":\"string\"},\"encoding\":{\"type\":\"string\"},\"version\":{\"type\":\"number\"},\"isDirty\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"isClosed\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]},\"eol\":{\"anyOf\":[{\"enum\":[1],\"type\":\"number\"},{\"enum\":[2],\"type\":\"number\"}]},\"lineCount\":{\"type\":\"number\"}},\"required\":[\"uri\",\"fileName\",\"isUntitled\",\"languageId\",\"encoding\",\"version\",\"isDirty\",\"isClosed\",\"eol\",\"lineCount\"]},{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"languageId\":{\"type\":\"string\"}},\"required\":[\"languageId\"]}]}}}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.workspace.getConfiguration.\",\"content\":{\"application/json\":{\"schema\":{}}}}}}},\"/vscode/workspace/getWorkspaceFolder\":{\"post\":{\"operationId\":\"vscode.workspace.getWorkspaceFolder\",\"tags\":[\"vscode.workspace\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}},\"required\":[\"uri\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.workspace.getWorkspaceFolder.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"name\":{\"type\":\"string\"},\"index\":{\"type\":\"number\"}},\"required\":[\"uri\",\"name\",\"index\"]}}}}}}},\"/vscode/workspace/save\":{\"post\":{\"operationId\":\"vscode.workspace.save\",\"tags\":[\"vscode.workspace\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}},\"required\":[\"uri\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.workspace.save.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}}}}}}},\"/vscode/workspace/saveAll\":{\"post\":{\"operationId\":\"vscode.workspace.saveAll\",\"tags\":[\"vscode.workspace\"],\"requestBody\":{\"required\":false,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"includeUntitled\":{\"anyOf\":[{},{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}}}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.workspace.saveAll.\",\"content\":{\"application/json\":{\"schema\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}}}}}}},\"/vscode/workspace/saveAs\":{\"post\":{\"operationId\":\"vscode.workspace.saveAs\",\"tags\":[\"vscode.workspace\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}},\"required\":[\"uri\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.workspace.saveAs.\",\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]}}}}}}},\"/vscode/workspace/updateWorkspaceFolders\":{\"post\":{\"operationId\":\"vscode.workspace.updateWorkspaceFolders\",\"tags\":[\"vscode.workspace\"],\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"start\":{\"type\":\"number\"},\"deleteCount\":{\"anyOf\":[{},{\"nullable\":true},{\"type\":\"number\"}]},\"workspaceFoldersToAdd\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"properties\":{\"uri\":{\"type\":\"object\",\"properties\":{\"scheme\":{\"type\":\"string\"},\"authority\":{\"type\":\"string\"},\"path\":{\"type\":\"string\"},\"query\":{\"type\":\"string\"},\"fragment\":{\"type\":\"string\"},\"fsPath\":{\"type\":\"string\"}},\"required\":[\"scheme\",\"authority\",\"path\",\"query\",\"fragment\",\"fsPath\"]},\"name\":{\"type\":\"string\"}},\"required\":[\"uri\"]}}},\"required\":[\"start\",\"deleteCount\"]}}}},\"responses\":{\"200\":{\"description\":\"Result of vscode.workspace.updateWorkspaceFolders.\",\"content\":{\"application/json\":{\"schema\":{\"anyOf\":[{\"enum\":[false],\"type\":\"boolean\"},{\"enum\":[true],\"type\":\"boolean\"}]}}}}}}}}},\n      });\n\n      queueMicrotask(() => {\n        const buttons = document.querySelectorAll('.download-container .download-button span');\n        if (buttons.length >= 2) {\n          buttons[0].textContent = 'Download OpenAPI JSON';\n          buttons[1].textContent = 'Download OpenAPI YAML';\n        }\n      });\n    </script>\n  </body>\n</html>";

export const vscodeDocsMethods = new Map([
  [
    "vscode.authentication.getAccounts",
    {
      "methodName": "vscode.authentication.getAccounts",
      "httpPath": "/vscode/authentication/getAccounts",
      "requestSchema": {
        "type": "object",
        "properties": {
          "providerId": {
            "type": "string"
          }
        },
        "required": [
          "providerId"
        ]
      },
      "responseSchema": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            },
            "label": {
              "type": "string"
            }
          },
          "required": [
            "id",
            "label"
          ]
        }
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.commands.executeCommand",
    {
      "methodName": "vscode.commands.executeCommand",
      "httpPath": "/vscode/commands/executeCommand",
      "requestSchema": {
        "type": "object",
        "properties": {
          "command": {
            "type": "string"
          },
          "rest": {
            "type": "array",
            "items": {}
          }
        },
        "required": [
          "command"
        ]
      },
      "responseSchema": {},
      "requestRequired": true
    }
  ],
  [
    "vscode.commands.getCommands",
    {
      "methodName": "vscode.commands.getCommands",
      "httpPath": "/vscode/commands/getCommands",
      "requestSchema": {
        "type": "object",
        "properties": {
          "filterInternal": {
            "anyOf": [
              {},
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          }
        }
      },
      "responseSchema": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "requestRequired": false
    }
  ],
  [
    "vscode.debug.addBreakpoints",
    {
      "methodName": "vscode.debug.addBreakpoints",
      "httpPath": "/vscode/debug/addBreakpoints",
      "requestSchema": {
        "type": "object",
        "properties": {
          "breakpoints": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string"
                },
                "enabled": {
                  "anyOf": [
                    {
                      "enum": [
                        false
                      ],
                      "type": "boolean"
                    },
                    {
                      "enum": [
                        true
                      ],
                      "type": "boolean"
                    }
                  ]
                },
                "condition": {
                  "type": "string"
                },
                "hitCondition": {
                  "type": "string"
                },
                "logMessage": {
                  "type": "string"
                }
              },
              "required": [
                "id",
                "enabled"
              ]
            }
          }
        },
        "required": [
          "breakpoints"
        ]
      },
      "responseSchema": {},
      "requestRequired": true
    }
  ],
  [
    "vscode.debug.removeBreakpoints",
    {
      "methodName": "vscode.debug.removeBreakpoints",
      "httpPath": "/vscode/debug/removeBreakpoints",
      "requestSchema": {
        "type": "object",
        "properties": {
          "breakpoints": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string"
                },
                "enabled": {
                  "anyOf": [
                    {
                      "enum": [
                        false
                      ],
                      "type": "boolean"
                    },
                    {
                      "enum": [
                        true
                      ],
                      "type": "boolean"
                    }
                  ]
                },
                "condition": {
                  "type": "string"
                },
                "hitCondition": {
                  "type": "string"
                },
                "logMessage": {
                  "type": "string"
                }
              },
              "required": [
                "id",
                "enabled"
              ]
            }
          }
        },
        "required": [
          "breakpoints"
        ]
      },
      "responseSchema": {},
      "requestRequired": true
    }
  ],
  [
    "vscode.debug.startDebugging",
    {
      "methodName": "vscode.debug.startDebugging",
      "httpPath": "/vscode/debug/startDebugging",
      "requestSchema": {
        "type": "object",
        "properties": {
          "folder": {
            "type": "object",
            "properties": {
              "uri": {
                "type": "object",
                "properties": {
                  "scheme": {
                    "type": "string"
                  },
                  "authority": {
                    "type": "string"
                  },
                  "path": {
                    "type": "string"
                  },
                  "query": {
                    "type": "string"
                  },
                  "fragment": {
                    "type": "string"
                  },
                  "fsPath": {
                    "type": "string"
                  }
                },
                "required": [
                  "scheme",
                  "authority",
                  "path",
                  "query",
                  "fragment",
                  "fsPath"
                ]
              },
              "name": {
                "type": "string"
              },
              "index": {
                "type": "number"
              }
            },
            "required": [
              "uri",
              "name",
              "index"
            ]
          },
          "nameOrConfiguration": {
            "anyOf": [
              {
                "type": "string"
              },
              {}
            ]
          },
          "parentSessionOrOptions": {
            "anyOf": [
              {},
              {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "string"
                  },
                  "type": {
                    "type": "string"
                  },
                  "parentSession": {},
                  "name": {
                    "type": "string"
                  },
                  "workspaceFolder": {
                    "type": "object",
                    "properties": {
                      "uri": {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      },
                      "name": {
                        "type": "string"
                      },
                      "index": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "uri",
                      "name",
                      "index"
                    ]
                  },
                  "configuration": {}
                },
                "required": [
                  "id",
                  "type",
                  "name",
                  "configuration"
                ]
              },
              {
                "type": "object",
                "properties": {
                  "parentSession": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string"
                      },
                      "type": {
                        "type": "string"
                      },
                      "parentSession": {},
                      "name": {
                        "type": "string"
                      },
                      "workspaceFolder": {
                        "type": "object",
                        "properties": {
                          "uri": {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          },
                          "name": {
                            "type": "string"
                          },
                          "index": {
                            "type": "number"
                          }
                        },
                        "required": [
                          "uri",
                          "name",
                          "index"
                        ]
                      },
                      "configuration": {}
                    },
                    "required": [
                      "id",
                      "type",
                      "parentSession",
                      "name",
                      "configuration"
                    ]
                  },
                  "lifecycleManagedByParent": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  },
                  "consoleMode": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          0
                        ],
                        "type": "number"
                      },
                      {
                        "enum": [
                          1
                        ],
                        "type": "number"
                      }
                    ]
                  },
                  "noDebug": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  },
                  "compact": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  },
                  "suppressSaveBeforeStart": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  },
                  "suppressDebugToolbar": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  },
                  "suppressDebugStatusbar": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  },
                  "suppressDebugView": {
                    "anyOf": [
                      {},
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  },
                  "testRun": {
                    "type": "object",
                    "properties": {
                      "name": {
                        "type": "string"
                      },
                      "token": {
                        "type": "object",
                        "properties": {
                          "isCancellationRequested": {
                            "anyOf": [
                              {
                                "enum": [
                                  false
                                ],
                                "type": "boolean"
                              },
                              {
                                "enum": [
                                  true
                                ],
                                "type": "boolean"
                              }
                            ]
                          }
                        },
                        "required": [
                          "isCancellationRequested"
                        ]
                      },
                      "isPersisted": {
                        "anyOf": [
                          {
                            "enum": [
                              false
                            ],
                            "type": "boolean"
                          },
                          {
                            "enum": [
                              true
                            ],
                            "type": "boolean"
                          }
                        ]
                      }
                    },
                    "required": [
                      "token",
                      "isPersisted"
                    ]
                  }
                },
                "required": [
                  "lifecycleManagedByParent",
                  "consoleMode",
                  "noDebug",
                  "compact",
                  "suppressSaveBeforeStart",
                  "suppressDebugToolbar",
                  "suppressDebugStatusbar",
                  "suppressDebugView"
                ]
              }
            ]
          }
        },
        "required": [
          "nameOrConfiguration"
        ]
      },
      "responseSchema": {
        "anyOf": [
          {
            "enum": [
              false
            ],
            "type": "boolean"
          },
          {
            "enum": [
              true
            ],
            "type": "boolean"
          }
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.debug.stopDebugging",
    {
      "methodName": "vscode.debug.stopDebugging",
      "httpPath": "/vscode/debug/stopDebugging",
      "requestSchema": {
        "type": "object",
        "properties": {
          "session": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string"
              },
              "type": {
                "type": "string"
              },
              "parentSession": {},
              "name": {
                "type": "string"
              },
              "workspaceFolder": {
                "type": "object",
                "properties": {
                  "uri": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  },
                  "name": {
                    "type": "string"
                  },
                  "index": {
                    "type": "number"
                  }
                },
                "required": [
                  "uri",
                  "name",
                  "index"
                ]
              },
              "configuration": {}
            },
            "required": [
              "id",
              "type",
              "parentSession",
              "name",
              "configuration"
            ]
          }
        }
      },
      "responseSchema": {},
      "requestRequired": false
    }
  ],
  [
    "vscode.env.asExternalUri",
    {
      "methodName": "vscode.env.asExternalUri",
      "httpPath": "/vscode/env/asExternalUri",
      "requestSchema": {
        "type": "object",
        "properties": {
          "target": {
            "type": "object",
            "properties": {
              "scheme": {
                "type": "string"
              },
              "authority": {
                "type": "string"
              },
              "path": {
                "type": "string"
              },
              "query": {
                "type": "string"
              },
              "fragment": {
                "type": "string"
              },
              "fsPath": {
                "type": "string"
              }
            },
            "required": [
              "scheme",
              "authority",
              "path",
              "query",
              "fragment",
              "fsPath"
            ]
          }
        },
        "required": [
          "target"
        ]
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "scheme": {
            "type": "string"
          },
          "authority": {
            "type": "string"
          },
          "path": {
            "type": "string"
          },
          "query": {
            "type": "string"
          },
          "fragment": {
            "type": "string"
          },
          "fsPath": {
            "type": "string"
          }
        },
        "required": [
          "scheme",
          "authority",
          "path",
          "query",
          "fragment",
          "fsPath"
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.env.openExternal",
    {
      "methodName": "vscode.env.openExternal",
      "httpPath": "/vscode/env/openExternal",
      "requestSchema": {
        "type": "object",
        "properties": {
          "target": {
            "type": "object",
            "properties": {
              "scheme": {
                "type": "string"
              },
              "authority": {
                "type": "string"
              },
              "path": {
                "type": "string"
              },
              "query": {
                "type": "string"
              },
              "fragment": {
                "type": "string"
              },
              "fsPath": {
                "type": "string"
              }
            },
            "required": [
              "scheme",
              "authority",
              "path",
              "query",
              "fragment",
              "fsPath"
            ]
          }
        },
        "required": [
          "target"
        ]
      },
      "responseSchema": {
        "anyOf": [
          {
            "enum": [
              false
            ],
            "type": "boolean"
          },
          {
            "enum": [
              true
            ],
            "type": "boolean"
          }
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.extensions.getExtension",
    {
      "methodName": "vscode.extensions.getExtension",
      "httpPath": "/vscode/extensions/getExtension",
      "requestSchema": {
        "type": "object",
        "properties": {
          "extensionId": {
            "type": "string"
          }
        },
        "required": [
          "extensionId"
        ]
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string"
          },
          "extensionUri": {
            "type": "object",
            "properties": {
              "scheme": {
                "type": "string"
              },
              "authority": {
                "type": "string"
              },
              "path": {
                "type": "string"
              },
              "query": {
                "type": "string"
              },
              "fragment": {
                "type": "string"
              },
              "fsPath": {
                "type": "string"
              }
            },
            "required": [
              "scheme",
              "authority",
              "path",
              "query",
              "fragment",
              "fsPath"
            ]
          },
          "extensionPath": {
            "type": "string"
          },
          "isActive": {
            "anyOf": [
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          },
          "packageJSON": {},
          "extensionKind": {
            "anyOf": [
              {
                "enum": [
                  1
                ],
                "type": "number"
              },
              {
                "enum": [
                  2
                ],
                "type": "number"
              }
            ]
          },
          "exports": {}
        },
        "required": [
          "id",
          "extensionUri",
          "extensionPath",
          "isActive",
          "packageJSON",
          "extensionKind",
          "exports"
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.languages.createDiagnosticCollection",
    {
      "methodName": "vscode.languages.createDiagnosticCollection",
      "httpPath": "/vscode/languages/createDiagnosticCollection",
      "requestSchema": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string"
          }
        }
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string"
          }
        },
        "required": [
          "name"
        ]
      },
      "requestRequired": false
    }
  ],
  [
    "vscode.languages.getLanguages",
    {
      "methodName": "vscode.languages.getLanguages",
      "httpPath": "/vscode/languages/getLanguages",
      "requestSchema": {
        "type": "object"
      },
      "responseSchema": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "requestRequired": false
    }
  ],
  [
    "vscode.languages.match",
    {
      "methodName": "vscode.languages.match",
      "httpPath": "/vscode/languages/match",
      "requestSchema": {
        "type": "object",
        "properties": {
          "selector": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "object",
                "properties": {
                  "language": {
                    "type": "string"
                  },
                  "notebookType": {
                    "type": "string"
                  },
                  "scheme": {
                    "type": "string"
                  },
                  "pattern": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "baseUri": {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          },
                          "base": {
                            "type": "string"
                          },
                          "pattern": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "baseUri",
                          "base",
                          "pattern"
                        ]
                      }
                    ]
                  }
                },
                "required": [
                  "pattern"
                ]
              },
              {
                "type": "array",
                "items": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "object",
                      "properties": {
                        "language": {
                          "type": "string"
                        },
                        "notebookType": {
                          "type": "string"
                        },
                        "scheme": {
                          "type": "string"
                        },
                        "pattern": {
                          "anyOf": [
                            {},
                            {
                              "type": "string"
                            },
                            {
                              "type": "object",
                              "properties": {
                                "baseUri": {
                                  "type": "object",
                                  "properties": {
                                    "scheme": {
                                      "type": "string"
                                    },
                                    "authority": {
                                      "type": "string"
                                    },
                                    "path": {
                                      "type": "string"
                                    },
                                    "query": {
                                      "type": "string"
                                    },
                                    "fragment": {
                                      "type": "string"
                                    },
                                    "fsPath": {
                                      "type": "string"
                                    }
                                  },
                                  "required": [
                                    "scheme",
                                    "authority",
                                    "path",
                                    "query",
                                    "fragment",
                                    "fsPath"
                                  ]
                                },
                                "base": {
                                  "type": "string"
                                },
                                "pattern": {
                                  "type": "string"
                                }
                              },
                              "required": [
                                "baseUri",
                                "base",
                                "pattern"
                              ]
                            }
                          ]
                        }
                      },
                      "required": [
                        "pattern"
                      ]
                    }
                  ]
                }
              }
            ]
          },
          "document": {
            "type": "object",
            "properties": {
              "uri": {
                "type": "object",
                "properties": {
                  "scheme": {
                    "type": "string"
                  },
                  "authority": {
                    "type": "string"
                  },
                  "path": {
                    "type": "string"
                  },
                  "query": {
                    "type": "string"
                  },
                  "fragment": {
                    "type": "string"
                  },
                  "fsPath": {
                    "type": "string"
                  }
                },
                "required": [
                  "scheme",
                  "authority",
                  "path",
                  "query",
                  "fragment",
                  "fsPath"
                ]
              },
              "fileName": {
                "type": "string"
              },
              "isUntitled": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "languageId": {
                "type": "string"
              },
              "encoding": {
                "type": "string"
              },
              "version": {
                "type": "number"
              },
              "isDirty": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "isClosed": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "eol": {
                "anyOf": [
                  {
                    "enum": [
                      1
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      2
                    ],
                    "type": "number"
                  }
                ]
              },
              "lineCount": {
                "type": "number"
              }
            },
            "required": [
              "uri",
              "fileName",
              "isUntitled",
              "languageId",
              "encoding",
              "version",
              "isDirty",
              "isClosed",
              "eol",
              "lineCount"
            ]
          }
        },
        "required": [
          "selector",
          "document"
        ]
      },
      "responseSchema": {
        "type": "number"
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.languages.setTextDocumentLanguage",
    {
      "methodName": "vscode.languages.setTextDocumentLanguage",
      "httpPath": "/vscode/languages/setTextDocumentLanguage",
      "requestSchema": {
        "type": "object",
        "properties": {
          "document": {
            "type": "object",
            "properties": {
              "uri": {
                "type": "object",
                "properties": {
                  "scheme": {
                    "type": "string"
                  },
                  "authority": {
                    "type": "string"
                  },
                  "path": {
                    "type": "string"
                  },
                  "query": {
                    "type": "string"
                  },
                  "fragment": {
                    "type": "string"
                  },
                  "fsPath": {
                    "type": "string"
                  }
                },
                "required": [
                  "scheme",
                  "authority",
                  "path",
                  "query",
                  "fragment",
                  "fsPath"
                ]
              },
              "fileName": {
                "type": "string"
              },
              "isUntitled": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "languageId": {
                "type": "string"
              },
              "encoding": {
                "type": "string"
              },
              "version": {
                "type": "number"
              },
              "isDirty": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "isClosed": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "eol": {
                "anyOf": [
                  {
                    "enum": [
                      1
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      2
                    ],
                    "type": "number"
                  }
                ]
              },
              "lineCount": {
                "type": "number"
              }
            },
            "required": [
              "uri",
              "fileName",
              "isUntitled",
              "languageId",
              "encoding",
              "version",
              "isDirty",
              "isClosed",
              "eol",
              "lineCount"
            ]
          },
          "languageId": {
            "type": "string"
          }
        },
        "required": [
          "document",
          "languageId"
        ]
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "uri": {
            "type": "object",
            "properties": {
              "scheme": {
                "type": "string"
              },
              "authority": {
                "type": "string"
              },
              "path": {
                "type": "string"
              },
              "query": {
                "type": "string"
              },
              "fragment": {
                "type": "string"
              },
              "fsPath": {
                "type": "string"
              }
            },
            "required": [
              "scheme",
              "authority",
              "path",
              "query",
              "fragment",
              "fsPath"
            ]
          },
          "fileName": {
            "type": "string"
          },
          "isUntitled": {
            "anyOf": [
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          },
          "languageId": {
            "type": "string"
          },
          "encoding": {
            "type": "string"
          },
          "version": {
            "type": "number"
          },
          "isDirty": {
            "anyOf": [
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          },
          "isClosed": {
            "anyOf": [
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          },
          "eol": {
            "anyOf": [
              {
                "enum": [
                  1
                ],
                "type": "number"
              },
              {
                "enum": [
                  2
                ],
                "type": "number"
              }
            ]
          },
          "lineCount": {
            "type": "number"
          }
        },
        "required": [
          "uri",
          "fileName",
          "isUntitled",
          "languageId",
          "encoding",
          "version",
          "isDirty",
          "isClosed",
          "eol",
          "lineCount"
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.lm.selectChatModels",
    {
      "methodName": "vscode.lm.selectChatModels",
      "httpPath": "/vscode/lm/selectChatModels",
      "requestSchema": {
        "type": "object",
        "properties": {
          "selector": {
            "type": "object",
            "properties": {
              "vendor": {
                "type": "string"
              },
              "family": {
                "type": "string"
              },
              "version": {
                "type": "string"
              },
              "id": {
                "type": "string"
              }
            }
          }
        }
      },
      "responseSchema": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string"
            },
            "id": {
              "type": "string"
            },
            "vendor": {
              "type": "string"
            },
            "family": {
              "type": "string"
            },
            "version": {
              "type": "string"
            },
            "maxInputTokens": {
              "type": "number"
            }
          },
          "required": [
            "name",
            "id",
            "vendor",
            "family",
            "version",
            "maxInputTokens"
          ]
        }
      },
      "requestRequired": false
    }
  ],
  [
    "vscode.window.createTextEditorDecorationType",
    {
      "methodName": "vscode.window.createTextEditorDecorationType",
      "httpPath": "/vscode/window/createTextEditorDecorationType",
      "requestSchema": {
        "type": "object",
        "properties": {
          "options": {
            "type": "object",
            "properties": {
              "isWholeLine": {
                "anyOf": [
                  {},
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "rangeBehavior": {
                "anyOf": [
                  {},
                  {
                    "enum": [
                      0
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      1
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      2
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      3
                    ],
                    "type": "number"
                  }
                ]
              },
              "overviewRulerLane": {
                "anyOf": [
                  {},
                  {
                    "enum": [
                      1
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      2
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      4
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      7
                    ],
                    "type": "number"
                  }
                ]
              },
              "light": {
                "type": "object",
                "properties": {
                  "backgroundColor": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "outline": {
                    "type": "string"
                  },
                  "outlineColor": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "outlineStyle": {
                    "type": "string"
                  },
                  "outlineWidth": {
                    "type": "string"
                  },
                  "border": {
                    "type": "string"
                  },
                  "borderColor": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "borderRadius": {
                    "type": "string"
                  },
                  "borderSpacing": {
                    "type": "string"
                  },
                  "borderStyle": {
                    "type": "string"
                  },
                  "borderWidth": {
                    "type": "string"
                  },
                  "fontStyle": {
                    "type": "string"
                  },
                  "fontWeight": {
                    "type": "string"
                  },
                  "textDecoration": {
                    "type": "string"
                  },
                  "cursor": {
                    "type": "string"
                  },
                  "color": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "opacity": {
                    "type": "string"
                  },
                  "letterSpacing": {
                    "type": "string"
                  },
                  "gutterIconPath": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      }
                    ]
                  },
                  "gutterIconSize": {
                    "type": "string"
                  },
                  "overviewRulerColor": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "before": {
                    "type": "object",
                    "properties": {
                      "contentText": {
                        "type": "string"
                      },
                      "contentIconPath": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          }
                        ]
                      },
                      "border": {
                        "type": "string"
                      },
                      "borderColor": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "fontStyle": {
                        "type": "string"
                      },
                      "fontWeight": {
                        "type": "string"
                      },
                      "textDecoration": {
                        "type": "string"
                      },
                      "color": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "backgroundColor": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "margin": {
                        "type": "string"
                      },
                      "width": {
                        "type": "string"
                      },
                      "height": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "contentIconPath",
                      "borderColor",
                      "color",
                      "backgroundColor"
                    ]
                  },
                  "after": {
                    "type": "object",
                    "properties": {
                      "contentText": {
                        "type": "string"
                      },
                      "contentIconPath": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          }
                        ]
                      },
                      "border": {
                        "type": "string"
                      },
                      "borderColor": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "fontStyle": {
                        "type": "string"
                      },
                      "fontWeight": {
                        "type": "string"
                      },
                      "textDecoration": {
                        "type": "string"
                      },
                      "color": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "backgroundColor": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "margin": {
                        "type": "string"
                      },
                      "width": {
                        "type": "string"
                      },
                      "height": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "contentIconPath",
                      "borderColor",
                      "color",
                      "backgroundColor"
                    ]
                  }
                },
                "required": [
                  "backgroundColor",
                  "outlineColor",
                  "borderColor",
                  "color",
                  "gutterIconPath",
                  "overviewRulerColor"
                ]
              },
              "dark": {
                "type": "object",
                "properties": {
                  "backgroundColor": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "outline": {
                    "type": "string"
                  },
                  "outlineColor": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "outlineStyle": {
                    "type": "string"
                  },
                  "outlineWidth": {
                    "type": "string"
                  },
                  "border": {
                    "type": "string"
                  },
                  "borderColor": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "borderRadius": {
                    "type": "string"
                  },
                  "borderSpacing": {
                    "type": "string"
                  },
                  "borderStyle": {
                    "type": "string"
                  },
                  "borderWidth": {
                    "type": "string"
                  },
                  "fontStyle": {
                    "type": "string"
                  },
                  "fontWeight": {
                    "type": "string"
                  },
                  "textDecoration": {
                    "type": "string"
                  },
                  "cursor": {
                    "type": "string"
                  },
                  "color": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "opacity": {
                    "type": "string"
                  },
                  "letterSpacing": {
                    "type": "string"
                  },
                  "gutterIconPath": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      }
                    ]
                  },
                  "gutterIconSize": {
                    "type": "string"
                  },
                  "overviewRulerColor": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "before": {
                    "type": "object",
                    "properties": {
                      "contentText": {
                        "type": "string"
                      },
                      "contentIconPath": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          }
                        ]
                      },
                      "border": {
                        "type": "string"
                      },
                      "borderColor": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "fontStyle": {
                        "type": "string"
                      },
                      "fontWeight": {
                        "type": "string"
                      },
                      "textDecoration": {
                        "type": "string"
                      },
                      "color": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "backgroundColor": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "margin": {
                        "type": "string"
                      },
                      "width": {
                        "type": "string"
                      },
                      "height": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "contentIconPath",
                      "borderColor",
                      "color",
                      "backgroundColor"
                    ]
                  },
                  "after": {
                    "type": "object",
                    "properties": {
                      "contentText": {
                        "type": "string"
                      },
                      "contentIconPath": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "scheme": {
                                "type": "string"
                              },
                              "authority": {
                                "type": "string"
                              },
                              "path": {
                                "type": "string"
                              },
                              "query": {
                                "type": "string"
                              },
                              "fragment": {
                                "type": "string"
                              },
                              "fsPath": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "scheme",
                              "authority",
                              "path",
                              "query",
                              "fragment",
                              "fsPath"
                            ]
                          }
                        ]
                      },
                      "border": {
                        "type": "string"
                      },
                      "borderColor": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "fontStyle": {
                        "type": "string"
                      },
                      "fontWeight": {
                        "type": "string"
                      },
                      "textDecoration": {
                        "type": "string"
                      },
                      "color": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "backgroundColor": {
                        "anyOf": [
                          {},
                          {
                            "type": "string"
                          },
                          {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "id"
                            ]
                          }
                        ]
                      },
                      "margin": {
                        "type": "string"
                      },
                      "width": {
                        "type": "string"
                      },
                      "height": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "contentIconPath",
                      "borderColor",
                      "color",
                      "backgroundColor"
                    ]
                  }
                },
                "required": [
                  "backgroundColor",
                  "outlineColor",
                  "borderColor",
                  "color",
                  "gutterIconPath",
                  "overviewRulerColor"
                ]
              },
              "backgroundColor": {
                "anyOf": [
                  {},
                  {
                    "type": "string"
                  },
                  {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                ]
              },
              "outline": {
                "type": "string"
              },
              "outlineColor": {
                "anyOf": [
                  {},
                  {
                    "type": "string"
                  },
                  {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                ]
              },
              "outlineStyle": {
                "type": "string"
              },
              "outlineWidth": {
                "type": "string"
              },
              "border": {
                "type": "string"
              },
              "borderColor": {
                "anyOf": [
                  {},
                  {
                    "type": "string"
                  },
                  {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                ]
              },
              "borderRadius": {
                "type": "string"
              },
              "borderSpacing": {
                "type": "string"
              },
              "borderStyle": {
                "type": "string"
              },
              "borderWidth": {
                "type": "string"
              },
              "fontStyle": {
                "type": "string"
              },
              "fontWeight": {
                "type": "string"
              },
              "textDecoration": {
                "type": "string"
              },
              "cursor": {
                "type": "string"
              },
              "color": {
                "anyOf": [
                  {},
                  {
                    "type": "string"
                  },
                  {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                ]
              },
              "opacity": {
                "type": "string"
              },
              "letterSpacing": {
                "type": "string"
              },
              "gutterIconPath": {
                "anyOf": [
                  {},
                  {
                    "type": "string"
                  },
                  {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  }
                ]
              },
              "gutterIconSize": {
                "type": "string"
              },
              "overviewRulerColor": {
                "anyOf": [
                  {},
                  {
                    "type": "string"
                  },
                  {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                ]
              },
              "before": {
                "type": "object",
                "properties": {
                  "contentText": {
                    "type": "string"
                  },
                  "contentIconPath": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      }
                    ]
                  },
                  "border": {
                    "type": "string"
                  },
                  "borderColor": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "fontStyle": {
                    "type": "string"
                  },
                  "fontWeight": {
                    "type": "string"
                  },
                  "textDecoration": {
                    "type": "string"
                  },
                  "color": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "backgroundColor": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "margin": {
                    "type": "string"
                  },
                  "width": {
                    "type": "string"
                  },
                  "height": {
                    "type": "string"
                  }
                },
                "required": [
                  "contentIconPath",
                  "borderColor",
                  "color",
                  "backgroundColor"
                ]
              },
              "after": {
                "type": "object",
                "properties": {
                  "contentText": {
                    "type": "string"
                  },
                  "contentIconPath": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "scheme": {
                            "type": "string"
                          },
                          "authority": {
                            "type": "string"
                          },
                          "path": {
                            "type": "string"
                          },
                          "query": {
                            "type": "string"
                          },
                          "fragment": {
                            "type": "string"
                          },
                          "fsPath": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "scheme",
                          "authority",
                          "path",
                          "query",
                          "fragment",
                          "fsPath"
                        ]
                      }
                    ]
                  },
                  "border": {
                    "type": "string"
                  },
                  "borderColor": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "fontStyle": {
                    "type": "string"
                  },
                  "fontWeight": {
                    "type": "string"
                  },
                  "textDecoration": {
                    "type": "string"
                  },
                  "color": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "backgroundColor": {
                    "anyOf": [
                      {},
                      {
                        "type": "string"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "id"
                        ]
                      }
                    ]
                  },
                  "margin": {
                    "type": "string"
                  },
                  "width": {
                    "type": "string"
                  },
                  "height": {
                    "type": "string"
                  }
                },
                "required": [
                  "contentIconPath",
                  "borderColor",
                  "color",
                  "backgroundColor"
                ]
              }
            },
            "required": [
              "isWholeLine",
              "rangeBehavior",
              "overviewRulerLane",
              "backgroundColor",
              "outlineColor",
              "borderColor",
              "color",
              "gutterIconPath",
              "overviewRulerColor"
            ]
          }
        },
        "required": [
          "options"
        ]
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "key": {
            "type": "string"
          }
        },
        "required": [
          "key"
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.window.showNotebookDocument",
    {
      "methodName": "vscode.window.showNotebookDocument",
      "httpPath": "/vscode/window/showNotebookDocument",
      "requestSchema": {
        "type": "object",
        "properties": {
          "document": {
            "type": "object",
            "properties": {
              "uri": {
                "type": "object",
                "properties": {
                  "scheme": {
                    "type": "string"
                  },
                  "authority": {
                    "type": "string"
                  },
                  "path": {
                    "type": "string"
                  },
                  "query": {
                    "type": "string"
                  },
                  "fragment": {
                    "type": "string"
                  },
                  "fsPath": {
                    "type": "string"
                  }
                },
                "required": [
                  "scheme",
                  "authority",
                  "path",
                  "query",
                  "fragment",
                  "fsPath"
                ]
              },
              "notebookType": {
                "type": "string"
              },
              "version": {
                "type": "number"
              },
              "isDirty": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "isUntitled": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "isClosed": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "metadata": {},
              "cellCount": {
                "type": "number"
              }
            },
            "required": [
              "uri",
              "notebookType",
              "version",
              "isDirty",
              "isUntitled",
              "isClosed",
              "metadata",
              "cellCount"
            ]
          },
          "options": {
            "type": "object",
            "properties": {
              "viewColumn": {
                "anyOf": [
                  {},
                  {
                    "enum": [
                      -1
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      -2
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      1
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      2
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      3
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      4
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      5
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      6
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      7
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      8
                    ],
                    "type": "number"
                  },
                  {
                    "enum": [
                      9
                    ],
                    "type": "number"
                  }
                ]
              },
              "preserveFocus": {
                "anyOf": [
                  {},
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "preview": {
                "anyOf": [
                  {},
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "selections": {
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "start": {
                      "type": "number"
                    },
                    "end": {
                      "type": "number"
                    },
                    "isEmpty": {
                      "anyOf": [
                        {
                          "enum": [
                            false
                          ],
                          "type": "boolean"
                        },
                        {
                          "enum": [
                            true
                          ],
                          "type": "boolean"
                        }
                      ]
                    }
                  },
                  "required": [
                    "start",
                    "end",
                    "isEmpty"
                  ]
                }
              }
            },
            "required": [
              "viewColumn",
              "preserveFocus",
              "preview"
            ]
          }
        },
        "required": [
          "document"
        ]
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "notebook": {
            "type": "object",
            "properties": {
              "uri": {
                "type": "object",
                "properties": {
                  "scheme": {
                    "type": "string"
                  },
                  "authority": {
                    "type": "string"
                  },
                  "path": {
                    "type": "string"
                  },
                  "query": {
                    "type": "string"
                  },
                  "fragment": {
                    "type": "string"
                  },
                  "fsPath": {
                    "type": "string"
                  }
                },
                "required": [
                  "scheme",
                  "authority",
                  "path",
                  "query",
                  "fragment",
                  "fsPath"
                ]
              },
              "notebookType": {
                "type": "string"
              },
              "version": {
                "type": "number"
              },
              "isDirty": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "isUntitled": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "isClosed": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "metadata": {},
              "cellCount": {
                "type": "number"
              }
            },
            "required": [
              "uri",
              "notebookType",
              "version",
              "isDirty",
              "isUntitled",
              "isClosed",
              "metadata",
              "cellCount"
            ]
          },
          "selection": {
            "type": "object",
            "properties": {
              "start": {
                "type": "number"
              },
              "end": {
                "type": "number"
              },
              "isEmpty": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              }
            },
            "required": [
              "start",
              "end",
              "isEmpty"
            ]
          },
          "selections": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "start": {
                  "type": "number"
                },
                "end": {
                  "type": "number"
                },
                "isEmpty": {
                  "anyOf": [
                    {
                      "enum": [
                        false
                      ],
                      "type": "boolean"
                    },
                    {
                      "enum": [
                        true
                      ],
                      "type": "boolean"
                    }
                  ]
                }
              },
              "required": [
                "start",
                "end",
                "isEmpty"
              ]
            }
          },
          "visibleRanges": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "start": {
                  "type": "number"
                },
                "end": {
                  "type": "number"
                },
                "isEmpty": {
                  "anyOf": [
                    {
                      "enum": [
                        false
                      ],
                      "type": "boolean"
                    },
                    {
                      "enum": [
                        true
                      ],
                      "type": "boolean"
                    }
                  ]
                }
              },
              "required": [
                "start",
                "end",
                "isEmpty"
              ]
            }
          },
          "viewColumn": {
            "anyOf": [
              {},
              {
                "enum": [
                  -1
                ],
                "type": "number"
              },
              {
                "enum": [
                  -2
                ],
                "type": "number"
              },
              {
                "enum": [
                  1
                ],
                "type": "number"
              },
              {
                "enum": [
                  2
                ],
                "type": "number"
              },
              {
                "enum": [
                  3
                ],
                "type": "number"
              },
              {
                "enum": [
                  4
                ],
                "type": "number"
              },
              {
                "enum": [
                  5
                ],
                "type": "number"
              },
              {
                "enum": [
                  6
                ],
                "type": "number"
              },
              {
                "enum": [
                  7
                ],
                "type": "number"
              },
              {
                "enum": [
                  8
                ],
                "type": "number"
              },
              {
                "enum": [
                  9
                ],
                "type": "number"
              }
            ]
          }
        },
        "required": [
          "notebook",
          "selection",
          "selections",
          "visibleRanges",
          "viewColumn"
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.window.showOpenDialog",
    {
      "methodName": "vscode.window.showOpenDialog",
      "httpPath": "/vscode/window/showOpenDialog",
      "requestSchema": {
        "type": "object",
        "properties": {
          "options": {
            "type": "object",
            "properties": {
              "defaultUri": {
                "type": "object",
                "properties": {
                  "scheme": {
                    "type": "string"
                  },
                  "authority": {
                    "type": "string"
                  },
                  "path": {
                    "type": "string"
                  },
                  "query": {
                    "type": "string"
                  },
                  "fragment": {
                    "type": "string"
                  },
                  "fsPath": {
                    "type": "string"
                  }
                },
                "required": [
                  "scheme",
                  "authority",
                  "path",
                  "query",
                  "fragment",
                  "fsPath"
                ]
              },
              "openLabel": {
                "type": "string"
              },
              "canSelectFiles": {
                "anyOf": [
                  {},
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "canSelectFolders": {
                "anyOf": [
                  {},
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "canSelectMany": {
                "anyOf": [
                  {},
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              },
              "filters": {},
              "title": {
                "type": "string"
              }
            },
            "required": [
              "canSelectFiles",
              "canSelectFolders",
              "canSelectMany"
            ]
          }
        }
      },
      "responseSchema": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "scheme": {
              "type": "string"
            },
            "authority": {
              "type": "string"
            },
            "path": {
              "type": "string"
            },
            "query": {
              "type": "string"
            },
            "fragment": {
              "type": "string"
            },
            "fsPath": {
              "type": "string"
            }
          },
          "required": [
            "scheme",
            "authority",
            "path",
            "query",
            "fragment",
            "fsPath"
          ]
        }
      },
      "requestRequired": false
    }
  ],
  [
    "vscode.window.showSaveDialog",
    {
      "methodName": "vscode.window.showSaveDialog",
      "httpPath": "/vscode/window/showSaveDialog",
      "requestSchema": {
        "type": "object",
        "properties": {
          "options": {
            "type": "object",
            "properties": {
              "defaultUri": {
                "type": "object",
                "properties": {
                  "scheme": {
                    "type": "string"
                  },
                  "authority": {
                    "type": "string"
                  },
                  "path": {
                    "type": "string"
                  },
                  "query": {
                    "type": "string"
                  },
                  "fragment": {
                    "type": "string"
                  },
                  "fsPath": {
                    "type": "string"
                  }
                },
                "required": [
                  "scheme",
                  "authority",
                  "path",
                  "query",
                  "fragment",
                  "fsPath"
                ]
              },
              "saveLabel": {
                "type": "string"
              },
              "filters": {},
              "title": {
                "type": "string"
              }
            }
          }
        }
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "scheme": {
            "type": "string"
          },
          "authority": {
            "type": "string"
          },
          "path": {
            "type": "string"
          },
          "query": {
            "type": "string"
          },
          "fragment": {
            "type": "string"
          },
          "fsPath": {
            "type": "string"
          }
        },
        "required": [
          "scheme",
          "authority",
          "path",
          "query",
          "fragment",
          "fsPath"
        ]
      },
      "requestRequired": false
    }
  ],
  [
    "vscode.window.showWorkspaceFolderPick",
    {
      "methodName": "vscode.window.showWorkspaceFolderPick",
      "httpPath": "/vscode/window/showWorkspaceFolderPick",
      "requestSchema": {
        "type": "object",
        "properties": {
          "options": {
            "type": "object",
            "properties": {
              "placeHolder": {
                "type": "string"
              },
              "ignoreFocusOut": {
                "anyOf": [
                  {},
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              }
            },
            "required": [
              "ignoreFocusOut"
            ]
          }
        }
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "uri": {
            "type": "object",
            "properties": {
              "scheme": {
                "type": "string"
              },
              "authority": {
                "type": "string"
              },
              "path": {
                "type": "string"
              },
              "query": {
                "type": "string"
              },
              "fragment": {
                "type": "string"
              },
              "fsPath": {
                "type": "string"
              }
            },
            "required": [
              "scheme",
              "authority",
              "path",
              "query",
              "fragment",
              "fsPath"
            ]
          },
          "name": {
            "type": "string"
          },
          "index": {
            "type": "number"
          }
        },
        "required": [
          "uri",
          "name",
          "index"
        ]
      },
      "requestRequired": false
    }
  ],
  [
    "vscode.workspace.asRelativePath",
    {
      "methodName": "vscode.workspace.asRelativePath",
      "httpPath": "/vscode/workspace/asRelativePath",
      "requestSchema": {
        "type": "object",
        "properties": {
          "pathOrUri": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "object",
                "properties": {
                  "scheme": {
                    "type": "string"
                  },
                  "authority": {
                    "type": "string"
                  },
                  "path": {
                    "type": "string"
                  },
                  "query": {
                    "type": "string"
                  },
                  "fragment": {
                    "type": "string"
                  },
                  "fsPath": {
                    "type": "string"
                  }
                },
                "required": [
                  "scheme",
                  "authority",
                  "path",
                  "query",
                  "fragment",
                  "fsPath"
                ]
              }
            ]
          },
          "includeWorkspaceFolder": {
            "anyOf": [
              {},
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          }
        },
        "required": [
          "pathOrUri"
        ]
      },
      "responseSchema": {
        "type": "string"
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.workspace.createFileSystemWatcher",
    {
      "methodName": "vscode.workspace.createFileSystemWatcher",
      "httpPath": "/vscode/workspace/createFileSystemWatcher",
      "requestSchema": {
        "type": "object",
        "properties": {
          "globPattern": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "object",
                "properties": {
                  "baseUri": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  },
                  "base": {
                    "type": "string"
                  },
                  "pattern": {
                    "type": "string"
                  }
                },
                "required": [
                  "baseUri",
                  "base",
                  "pattern"
                ]
              }
            ]
          },
          "ignoreCreateEvents": {
            "anyOf": [
              {},
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          },
          "ignoreChangeEvents": {
            "anyOf": [
              {},
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          },
          "ignoreDeleteEvents": {
            "anyOf": [
              {},
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          }
        },
        "required": [
          "globPattern"
        ]
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "ignoreCreateEvents": {
            "anyOf": [
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          },
          "ignoreChangeEvents": {
            "anyOf": [
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          },
          "ignoreDeleteEvents": {
            "anyOf": [
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          }
        },
        "required": [
          "ignoreCreateEvents",
          "ignoreChangeEvents",
          "ignoreDeleteEvents"
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.workspace.findFiles",
    {
      "methodName": "vscode.workspace.findFiles",
      "httpPath": "/vscode/workspace/findFiles",
      "requestSchema": {
        "type": "object",
        "properties": {
          "include": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "object",
                "properties": {
                  "baseUri": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  },
                  "base": {
                    "type": "string"
                  },
                  "pattern": {
                    "type": "string"
                  }
                },
                "required": [
                  "baseUri",
                  "base",
                  "pattern"
                ]
              }
            ]
          },
          "exclude": {
            "anyOf": [
              {},
              {
                "nullable": true
              },
              {
                "type": "string"
              },
              {
                "type": "object",
                "properties": {
                  "baseUri": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  },
                  "base": {
                    "type": "string"
                  },
                  "pattern": {
                    "type": "string"
                  }
                },
                "required": [
                  "baseUri",
                  "base",
                  "pattern"
                ]
              }
            ]
          },
          "maxResults": {
            "type": "number"
          },
          "token": {
            "type": "object",
            "properties": {
              "isCancellationRequested": {
                "anyOf": [
                  {
                    "enum": [
                      false
                    ],
                    "type": "boolean"
                  },
                  {
                    "enum": [
                      true
                    ],
                    "type": "boolean"
                  }
                ]
              }
            },
            "required": [
              "isCancellationRequested"
            ]
          }
        },
        "required": [
          "include"
        ]
      },
      "responseSchema": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "scheme": {
              "type": "string"
            },
            "authority": {
              "type": "string"
            },
            "path": {
              "type": "string"
            },
            "query": {
              "type": "string"
            },
            "fragment": {
              "type": "string"
            },
            "fsPath": {
              "type": "string"
            }
          },
          "required": [
            "scheme",
            "authority",
            "path",
            "query",
            "fragment",
            "fsPath"
          ]
        }
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.workspace.getConfiguration",
    {
      "methodName": "vscode.workspace.getConfiguration",
      "httpPath": "/vscode/workspace/getConfiguration",
      "requestSchema": {
        "type": "object",
        "properties": {
          "section": {
            "type": "string"
          },
          "scope": {
            "anyOf": [
              {},
              {
                "nullable": true
              },
              {
                "type": "object",
                "properties": {
                  "uri": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  },
                  "name": {
                    "type": "string"
                  },
                  "index": {
                    "type": "number"
                  }
                },
                "required": [
                  "uri",
                  "name",
                  "index"
                ]
              },
              {
                "type": "object",
                "properties": {
                  "scheme": {
                    "type": "string"
                  },
                  "authority": {
                    "type": "string"
                  },
                  "path": {
                    "type": "string"
                  },
                  "query": {
                    "type": "string"
                  },
                  "fragment": {
                    "type": "string"
                  },
                  "fsPath": {
                    "type": "string"
                  }
                },
                "required": [
                  "scheme",
                  "authority",
                  "path",
                  "query",
                  "fragment",
                  "fsPath"
                ]
              },
              {
                "type": "object",
                "properties": {
                  "uri": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  },
                  "fileName": {
                    "type": "string"
                  },
                  "isUntitled": {
                    "anyOf": [
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  },
                  "languageId": {
                    "type": "string"
                  },
                  "encoding": {
                    "type": "string"
                  },
                  "version": {
                    "type": "number"
                  },
                  "isDirty": {
                    "anyOf": [
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  },
                  "isClosed": {
                    "anyOf": [
                      {
                        "enum": [
                          false
                        ],
                        "type": "boolean"
                      },
                      {
                        "enum": [
                          true
                        ],
                        "type": "boolean"
                      }
                    ]
                  },
                  "eol": {
                    "anyOf": [
                      {
                        "enum": [
                          1
                        ],
                        "type": "number"
                      },
                      {
                        "enum": [
                          2
                        ],
                        "type": "number"
                      }
                    ]
                  },
                  "lineCount": {
                    "type": "number"
                  }
                },
                "required": [
                  "uri",
                  "fileName",
                  "isUntitled",
                  "languageId",
                  "encoding",
                  "version",
                  "isDirty",
                  "isClosed",
                  "eol",
                  "lineCount"
                ]
              },
              {
                "type": "object",
                "properties": {
                  "uri": {
                    "type": "object",
                    "properties": {
                      "scheme": {
                        "type": "string"
                      },
                      "authority": {
                        "type": "string"
                      },
                      "path": {
                        "type": "string"
                      },
                      "query": {
                        "type": "string"
                      },
                      "fragment": {
                        "type": "string"
                      },
                      "fsPath": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "scheme",
                      "authority",
                      "path",
                      "query",
                      "fragment",
                      "fsPath"
                    ]
                  },
                  "languageId": {
                    "type": "string"
                  }
                },
                "required": [
                  "languageId"
                ]
              }
            ]
          }
        }
      },
      "responseSchema": {},
      "requestRequired": false
    }
  ],
  [
    "vscode.workspace.getWorkspaceFolder",
    {
      "methodName": "vscode.workspace.getWorkspaceFolder",
      "httpPath": "/vscode/workspace/getWorkspaceFolder",
      "requestSchema": {
        "type": "object",
        "properties": {
          "uri": {
            "type": "object",
            "properties": {
              "scheme": {
                "type": "string"
              },
              "authority": {
                "type": "string"
              },
              "path": {
                "type": "string"
              },
              "query": {
                "type": "string"
              },
              "fragment": {
                "type": "string"
              },
              "fsPath": {
                "type": "string"
              }
            },
            "required": [
              "scheme",
              "authority",
              "path",
              "query",
              "fragment",
              "fsPath"
            ]
          }
        },
        "required": [
          "uri"
        ]
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "uri": {
            "type": "object",
            "properties": {
              "scheme": {
                "type": "string"
              },
              "authority": {
                "type": "string"
              },
              "path": {
                "type": "string"
              },
              "query": {
                "type": "string"
              },
              "fragment": {
                "type": "string"
              },
              "fsPath": {
                "type": "string"
              }
            },
            "required": [
              "scheme",
              "authority",
              "path",
              "query",
              "fragment",
              "fsPath"
            ]
          },
          "name": {
            "type": "string"
          },
          "index": {
            "type": "number"
          }
        },
        "required": [
          "uri",
          "name",
          "index"
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.workspace.save",
    {
      "methodName": "vscode.workspace.save",
      "httpPath": "/vscode/workspace/save",
      "requestSchema": {
        "type": "object",
        "properties": {
          "uri": {
            "type": "object",
            "properties": {
              "scheme": {
                "type": "string"
              },
              "authority": {
                "type": "string"
              },
              "path": {
                "type": "string"
              },
              "query": {
                "type": "string"
              },
              "fragment": {
                "type": "string"
              },
              "fsPath": {
                "type": "string"
              }
            },
            "required": [
              "scheme",
              "authority",
              "path",
              "query",
              "fragment",
              "fsPath"
            ]
          }
        },
        "required": [
          "uri"
        ]
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "scheme": {
            "type": "string"
          },
          "authority": {
            "type": "string"
          },
          "path": {
            "type": "string"
          },
          "query": {
            "type": "string"
          },
          "fragment": {
            "type": "string"
          },
          "fsPath": {
            "type": "string"
          }
        },
        "required": [
          "scheme",
          "authority",
          "path",
          "query",
          "fragment",
          "fsPath"
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.workspace.saveAll",
    {
      "methodName": "vscode.workspace.saveAll",
      "httpPath": "/vscode/workspace/saveAll",
      "requestSchema": {
        "type": "object",
        "properties": {
          "includeUntitled": {
            "anyOf": [
              {},
              {
                "enum": [
                  false
                ],
                "type": "boolean"
              },
              {
                "enum": [
                  true
                ],
                "type": "boolean"
              }
            ]
          }
        }
      },
      "responseSchema": {
        "anyOf": [
          {
            "enum": [
              false
            ],
            "type": "boolean"
          },
          {
            "enum": [
              true
            ],
            "type": "boolean"
          }
        ]
      },
      "requestRequired": false
    }
  ],
  [
    "vscode.workspace.saveAs",
    {
      "methodName": "vscode.workspace.saveAs",
      "httpPath": "/vscode/workspace/saveAs",
      "requestSchema": {
        "type": "object",
        "properties": {
          "uri": {
            "type": "object",
            "properties": {
              "scheme": {
                "type": "string"
              },
              "authority": {
                "type": "string"
              },
              "path": {
                "type": "string"
              },
              "query": {
                "type": "string"
              },
              "fragment": {
                "type": "string"
              },
              "fsPath": {
                "type": "string"
              }
            },
            "required": [
              "scheme",
              "authority",
              "path",
              "query",
              "fragment",
              "fsPath"
            ]
          }
        },
        "required": [
          "uri"
        ]
      },
      "responseSchema": {
        "type": "object",
        "properties": {
          "scheme": {
            "type": "string"
          },
          "authority": {
            "type": "string"
          },
          "path": {
            "type": "string"
          },
          "query": {
            "type": "string"
          },
          "fragment": {
            "type": "string"
          },
          "fsPath": {
            "type": "string"
          }
        },
        "required": [
          "scheme",
          "authority",
          "path",
          "query",
          "fragment",
          "fsPath"
        ]
      },
      "requestRequired": true
    }
  ],
  [
    "vscode.workspace.updateWorkspaceFolders",
    {
      "methodName": "vscode.workspace.updateWorkspaceFolders",
      "httpPath": "/vscode/workspace/updateWorkspaceFolders",
      "requestSchema": {
        "type": "object",
        "properties": {
          "start": {
            "type": "number"
          },
          "deleteCount": {
            "anyOf": [
              {},
              {
                "nullable": true
              },
              {
                "type": "number"
              }
            ]
          },
          "workspaceFoldersToAdd": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "uri": {
                  "type": "object",
                  "properties": {
                    "scheme": {
                      "type": "string"
                    },
                    "authority": {
                      "type": "string"
                    },
                    "path": {
                      "type": "string"
                    },
                    "query": {
                      "type": "string"
                    },
                    "fragment": {
                      "type": "string"
                    },
                    "fsPath": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "scheme",
                    "authority",
                    "path",
                    "query",
                    "fragment",
                    "fsPath"
                  ]
                },
                "name": {
                  "type": "string"
                }
              },
              "required": [
                "uri"
              ]
            }
          }
        },
        "required": [
          "start",
          "deleteCount"
        ]
      },
      "responseSchema": {
        "anyOf": [
          {
            "enum": [
              false
            ],
            "type": "boolean"
          },
          {
            "enum": [
              true
            ],
            "type": "boolean"
          }
        ]
      },
      "requestRequired": true
    }
  ]
]);
