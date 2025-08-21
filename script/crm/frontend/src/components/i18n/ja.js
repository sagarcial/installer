export default {
    pushNotification: {
      activeSubscriptionWebPush: "プッシュ通知を有効にする",
      updateSubscriptionWebPush: "プッシュ通知を更新する"
    },
    buscarMensagemModal: {
      title: "メッセージの検索（ベータ版）",
      searchPlaceholder: "検索する語句を入力してください",
      searchButton: "検索",
      loadingMessages: "メッセージを検索しています...",
      loadingMoreMessages: "さらにメッセージを読み込んでいます...",
      atendimento: "サービス： ＃",
      messageDate: "メッセージの日付: ",
      channel: "チャネル： ",
      status: "状態： ",
      group: "グループ： ",
      lastMessage: "最後のメッセージ: ",
      unknown: "未知",
      noMessages: "メッセージはありません",
      closeButton: "閉じる",
      statusMap: {
        closed: "閉鎖",
        open: "開ける",
        pending: "保留中",
        schedule: "予定"
      },
      isGroup: {
        yes: "はい",
        no: "いいえ"
      }
    },
    generalAgendamento: {
      appointments: "予約",
      addAppointment: "スケジュールを追加",
      attention: "注意！！このメッセージを本当に削除しますか?",
      oldMessages: "古いメッセージはクライアントから削除されません。",
      yes: "はい",
      no: "いいえ",
      message: "メッセージ",
      contact: "接触",
      actions: "アクション",
      status: "状態",
      type: "タイプ",
      date: "日付",
      created: "作成",
      dateFormat: "dd/MM/yyyy 時:分:秒"
    },
    status: {
      open: "開ける",
      closed: "閉鎖",
      pending: "保留中",
      schedule: "予定",
      undefined: "不定"
    },
    type: {
      chat: "文章",
      image: "画像",
      templates: "テンプレート",
      video: "ビデオ",
      application: "ファイル",
      text: "ファイル"
    },
    dialog: {
      title: "メッセージのスケジュール設定",
      close: "閉じる",
      selectWhatsapp: "WhatsAppを選択",
      selectContact: "連絡先を選択",
      loadingContacts: "しばらくお待ちください... 連絡先を読み込んでいます。",
      searchTip: "名前または電話番号で検索してください！"
    },
    inputMensagemAgendamento: {
      added: "追加した",
      templateError: "テンプレートが選択されていません。",
      scheduleError: "メッセージをスケジュールするには、「スケジュールの日付/時刻」フィールドに入力します。",
      templateScheduledSuccess: "テンプレートが正常にスケジュールされました。",
      templateSendError: "テンプレートの送信中にエラーが発生しました。",
      recurrenceCountLabel: "繰り返し回数（メッセージ作成時のデフォルト：1）",
      recurrenceLabel: "再発",
      noRepeat: "繰り返さないでください",
      every5Days: "5日ごと",
      every10Days: "10日ごと",
      every15Days: "15日ごと",
      every20Days: "20日ごと",
      every25Days: "25日ごと",
      every30Days: "30日ごと",
      every35Days: "35日ごと",
      every40Days: "40日ごと",
      every45Days: "45日ごと",
      every60Days: "60日ごと",
      messageScheduled: "メッセージのスケジュールが正常に完了しました。",
      placeholder: "メッセージを入力してください",
      scheduleFile: "スケジュールファイル",
      scheduleMessage: "スケジュールメッセージ",
      scheduleSticker: "スケジュールステッカー",
      scheduleImageTo: "スケジュール画像",
      scheduleVideo: "ビデオ会議のスケジュールリンク",
      templates: "テンプレート",
      activateSignature: "サブスクリプションを有効にする",
      deactivateSignature: "サブスクリプションを無効にする",
      confirmSend: "送信確認: 入力",
      cancelSend: "キャンセル: ESC",
      scheduleDateLabel: "予約日時",
      customSchedule: "カスタムスケジュール",
      thirthyMinutes: "30分で",
      isTomorrow: "明日",
      nextWeek: "来週",
      selectTemplate: "テンプレートを選択",
      schedule: "スケジュールするには",
      cancel: "キャンセル",
      selectWhatsapp: "WhatsAppを選択",
      selectContact: "連絡先を選択",
      emoji: "絵文字",
      find: "検索...",
      invalidFile: "無効なファイル",
      acceptFormats: "受け入れ可能な形式",
      error: "エラーが発生しました",
      fileNotFound: "アップロードするファイルがありません",
      messageNotFound: "送信するメッセージはありません",
      checkFiles: "選択したファイルのサイズと拡張子を確認する"
    },
    mixinCommonAgendamento: {
      note: "知らせ",
      buttonNotAvailable: "このボタンはモバイルでのみクリック可能です",
      dateFormat: "日/月/年"
    },
    aniversarios: {
      title: "誕生日",
      sendManualMessage: "誕生日メッセージを手動で送信する",
      modalTitle: "WhatsAppを選択",
      modalDescription: "誕生日メッセージを手動で送信する",
      modalWarning: "送信をクリックすると、その日に誕生日を迎える方に、チャンネルに登録した誕生日メッセージが送信されます。",
      sendingMessages: "しばらくお待ちください。誕生日メッセージを送信しています...",
      sendingMessagesSuccess: "誕生日メッセージが正常に送信されました。",
      sendingMessagesError: "誕生日メッセージの送信中にエラーが発生しました。",
      cancel: "キャンセル",
      send: "送信する",
      whatsappLabel: "ワッツアップ",
      columns: {
        id: "#",
        name: "名前",
        birthdayDate: "誕生日",
        actions: "アクション"
      }
    },
    api: {
      title: "API設定",
      addButton: "追加するには",
      postmanButton: "郵便配達員",
      copyToken: "トークンをコピー",
      editConfig: "設定を編集する",
      newToken: "新しいトークンを生成する",
      deleteConfig: "設定の削除",
      url: "URL",
      bearerToken: "無記名トークン",
      key: "鍵",
      actions: "アクション",
      dialogDeleteTitle: "注意！！",
      dialogDeleteMessage: "本当に削除しますか?",
      dialogNewTokenMessage: "本当に新しいトークンを生成してもよろしいですか？",
      deleteSuccess: "削除されました！",
      deleteError: "削除できませんでした。",
      tokenUpdated: "トークンが更新されました!",
      tokenUpdateError: "トークンを更新できません。",
      tokenCopied: "トークンをコピーしました!",
      dialogCancel: "いいえ",
      dialogConfirm: "はい",
      columns: {
        name: "名前",
        token: "トークン",
        isActive: "アクティブ",
        actions: "アクション"
      }
    },
    modalApi: {
      titleCreate: "API構成を作成する",
      titleEdit: "API設定の編集",
      fieldsetApiData: "APIデータ",
      apiNameLabel: "API名",
      apiSessionLabel: "送信者",
      apiSessionError: "必須",
      apiAuthTokenLabel: "認証トークン",
      apiAuthTokenHint: "ヘッダー内の承認として送信されます。プレフィックスがある場合は、ここに入力する必要があります。例：ベアラー、トークン",
      apiAuthTokenError: "認証トークンは必須です",
      fieldsetWebhook: "ウェブフック",
      activeLabel: "アクティブ",
      cancelButton: "キャンセル",
      saveButton: "保存",
      wabaBannerTitle: "公式API（WABA）",
      wabaBannerDescription1: "利用可能なエンドポイント: SetQueue、SetTicketInfo、SetTag、ShowTicketInformation、ShowChannelInformation、ShowTicketInformationChatBot、ShowAllTicketInformation",
      wabaBannerDescription2: "ベータ版: SendMessageParams、SendMessageAPIFile、SendMessageAPIFileURL、SendMessageAPIText、SendMessageAPITextBase64",
      wabaBannerDescription3: "メッセージやその他のコンポーネントを送信するには、公式のメタ コレクションを使用します。 ",
      wabaBannerLink: "リンク",
      validationError: "必須フィールドと不一致を確認します。",
      apiCreatedSuccess: "API が正常に作成されました。",
      apiEditedSuccess: "API が正常に編集されました。",
      apiError: "エラーが発生しました!"
    },
    assinatura: {
      backendVersion: "バックエンドバージョン: ",
      frontendVersion: "フロントエンドバージョン: ",
      expireIn: "このバージョンの有効期限: ",
      remainingDays: "次回の必須更新日: ",
      expiredVersion: "期限切れバージョンです!",
      days: "日数",
      blockOn: "ブロックされました",
      blockOff: "リリース",
      license_code: "ライセンスコード: ",
      license_expiry: "ライセンスの有効期限: ",
      is_blocked: "ブロックされました: ",
      pageTitle: "ライセンス管理",
      pageSubtitle: "ライセンス情報を制御および調整します。",
      license: "ライセンス： ",
      licenseStatusLabel: "ライセンスステータス: ",
      licenseActive: "アクティブ",
      licenseValidating: "検証中...",
      forceReleaseUpdateButton: "更新ボタンの強制リリース",
      emailLabel: "Eメール:",
      updateLicenseButton: "ライセンスの変更",
      modalTitle: "キーの変更",
      modalSubtitle: "ライセンスキーを更新する",
      emailFieldLabel: "新しいキー",
      emailFieldError: "キーは必須です",
      cancelButton: "キャンセル",
      saveButton: "保存",
      successMessage: "ライセンス キーが正常に更新されました。",
      errorLimitExceeded: "多くのアクティベーション試行が行われました。 1分後にもう一度お試しください",
      errorUpdate: "メールの更新中にエラーが発生しました。"
    },
    modalPlano: {
      titleCreate: "プランを作成",
      titleEdit: "プランを編集",
      valueLabel: "プランの価値",
      connectionsLabel: "接続",
      usersLabel: "ユーザー",
      cancelButton: "キャンセル",
      saveButton: "保存",
      successCreate: "プランが正常に作成されました。",
      successEdit: "プランの編集に成功しました。",
      error: "エラーが発生しました!"
    },
    atualizar: {
      migrationTitle: "ファイル移行",
      migrationBanner: "注意: これは元に戻せないプロセスであり、パブリック フォルダー内のファイルのコピーが Company サブフォルダーに作成されます。ファイル移行プロセスを開始する前に、VPS のスナップショットを作成し、介入の可能性に備えて、VPS 上の SSH 経由でルート ユーザーにアクセスできることを確認する必要があります。このプロセスは、VPS のパフォーマンスとファイルの数に応じて、最大数時間かかる場合があります。",
      migrationButton: "移行を開始する",
      cleanTitle: "パブリックフォルダーのクリーニング",
      cleanBanner: "警告: これは元に戻せないプロセスであり、パブリック フォルダー内のすべてのファイルが削除されます。ファイル クリーニング プロセスを開始する前に、VPS のスナップショットを作成し、介入の可能性に備えて、VPS 上の SSH 経由でルート ユーザーにアクセスできることを確認する必要があります。このプロセスは、VPS のパフォーマンスとファイルの数に応じて、最大数時間かかる場合があります。",
      cleanButton: "掃除を始める",
      updateTitle: "自動更新",
      updateButton: "アップデートを開始",
      updateBanner: "このプロセスは、VPS のスナップショットを作成した後にのみ実行してください。このプロセスは、テナント 1 のスーパー管理者が実行する必要があります。サーバーのバックアップ (スナップショット) を実行し、端末にアクセスできることを確認します。 VPSに不安定な状態がある場合、アップデートが失敗する可能性があり、ターミナル経由で自動アップデートを実行する必要があります。",
      buttonWarning: "このプロセスは、テナント 1 のスーパー管理者が実行する必要があります。サーバーのバックアップ (スナップショット) を実行し、端末にアクセスできることを確認します。更新プロセスを開始してもよろしいですか?",
      uploadSuccess: "ファイルが正常にアップロードされました。",
      uploadError: "ファイルの読み込み中にエラーが発生しました。",
      updateStartSuccess: "更新プロセスが正常に開始されました。",
      updateStartError: "更新プロセスを開始できませんでした。",
      migrationStartSuccess: "移行プロセスが正常に開始されました。",
      migrationStartError: "移行プロセスを開始できませんでした。",
      cleanStartSuccess: "クリーニングプロセスが正常に開始されました。",
      cleanStartError: "クリーニングプロセスを開始できませんでした。",
      fileValidationError: "許可されるのは update_rapido.zip ファイルのみです。"
    },
    configurarAvaliacao: {
      tooltipMessage: "レビュー メッセージを追加するときに、各レビューの応答メッセージをカスタマイズできます。それ以外の場合、システムは「レビューは正常に保存されました」で定義されているデフォルトのメッセージで応答します。",
      messagePlaceholder: "レビューメッセージを入力",
      title: "レビュー",
      tooltipTitle: "評価の種類:",
      tooltipEvaluation: "評価: 0 から 5 までの値が割り当てられます。",
      tooltipLabel: "ラベル: レビューごとに送信されたメッセージ。",
      saveButton: "保存",
      editablePlaceholder: "クリックしてラベルを編集",
      successMessage: "評価を更新しました。",
      errorMessage: "レビューの更新中にエラーが発生しました。",
      ratingStore: "評価メッセージが正常に保存されました",
      ratingStoreError: "評価を保存する際のエラーメッセージ",
      ratingStoreAttempt: "評価試行メッセージが正常に保存されました",
      labels: {
        ruim: "悪い",
        regular: "通常",
        bom: "良い",
        muitoBom: "とても良い",
        excelente: "素晴らしい",
        incrivel: "信じられない"
      }
    },
    listarAvaliacao: {
      empty: "空の",
      contactName: "連絡先名",
      title: "レビュー",
      addButton: "追加するには",
      searchPlaceholder: "位置特定",
      dateFilterPlaceholder: "日付でフィルタリング",
      evaluationColumn: "評価",
      userColumn: "ユーザー",
      ticketColumn: "サービス",
      dateColumn: "日付",
      actionsColumn: "アクション",
      deleteConfirmationTitle: "注意！！",
      deleteConfirmationMessage: "本当にレビューを削除しますか?",
      deleteSuccess: "レビューを削除しました",
      deleteError: "レビューの削除中にエラーが発生しました。",
      loadError: "レビューの読み込み中にエラーが発生しました。",
      dialogCancel: "いいえ",
      dialogConfirm: "はい"
    },
    modalAvaliacao: {
      editTitle: "評価を編集",
      createTitle: "評価を作成する",
      evaluationLabel: "評価",
      attemptsLabel: "試み",
      ticketLabel: "サービス",
      updateSuccess: "レビューの編集に成功しました。",
      createSuccess: "レビューが正常に作成されました。",
      errorMessage: "評価の保存中にエラーが発生しました。"
    },
    contatosCampanha: {
      campaign: "キャンペーン",
      start: "始める",
      end: "終わり",
      status: "状態",
      states: "州",
      labels: "タグ",
      wallet: "ポートフォリオ",
      backToCampaigns: "リストキャンペーン",
      contactsTitle: "連絡先",
      contacts: "連絡先",
      refreshTooltip: "リストを更新",
      clearCampaign: "クリアキャンペーン",
      addContacts: "連絡先を含める",
      filters: "フィルター（連絡先作成日）",
      selectContactsTitle: "連絡先を選択",
      errorFetchingContacts: "連絡先の取得中にエラーが発生しました。",
      errorAddingContacts: "連絡先の追加中にエラーが発生しました。",
      contactDeleted: "このキャンペーンから除外された連絡先。",
      contactsAdded: "連絡先が追加されました。",
      campaignCleared: "クリーンキャンペーンは成功しました。",
      confirmClearCampaign: "本当にキャンペーンの連絡先をクリアしますか?",
      errorClearingCampaign: "キャンペーンのクリア中にエラーが発生しました。",
      errorDelete: "キャンペーンの連絡先を削除できません",
      filterNamePhone: "フィルター名または電話番号",
      newContact: "生成するには",
      errorUsers: "ユーザーの読み込み中に問題が発生しました"
    },
    campanhas: {
      title: "キャンペーン",
      warningBanner: "BaileysとWhatsapp-Web.JSで利用可能なキャンペーン",
      addCampaign: "キャンペーンを追加",
      columns: {
        id: "ID",
        name: "キャンペーン",
        start: "始める",
        status: "状態",
        contactsCount: "数量連絡先",
        queueForSend: "提出待ちキュー",
        notSended: "送信されませんでした",
        sent: "送信済み",
        actions: "アクション"
      },
      status: {
        pending: "保留中",
        scheduled: "予定",
        processing: "処理",
        canceled: "キャンセル",
        finished: "完了"
      },
      actions: {
        downloadReportCsv: "CSVレポートをダウンロード",
        downloadReportPdf: "PDFレポートをダウンロード",
        refresh: "リストを更新",
        sortById: "IDで並べ替え",
        addCampaign: "キャンペーンを追加",
        programSend: "配送スケジュール",
        cancelCampaign: "キャンペーンをキャンセル",
        duplicateCampaign: "重複キャンペーン",
        downloadReport: "レポートをダウンロード",
        deleteCampaign: "キャンペーンを削除",
        editCampaign: "キャンペーンを編集",
        viewContacts: "連絡先を表示"
      },
      dialogs: {
        cancelCampaign: {
          title: "キャンペーンをキャンセル",
          message: "本当にキャンペーンをキャンセルしますか?"
        },
        cancelCampaignError: {
          message: "進行中のキャンペーンをキャンセルできません"
        },
        deleteCampaign: {
          title: "キャンペーンを削除",
          message: "本当にキャンペーンを削除しますか?"
        },
        duplicateCampaign: {
          title: "重複キャンペーン",
          message: "本当にキャンペーンを複製しますか?",
          no: "いいえ",
          yes: "はい"
        },
        startCampaign: {
          title: "キャンペーンを開始",
          message: "本当にキャンペーンを開始しますか?"
        }
      },
      notifications: {
        campaignStarted: "キャンペーンを開始しました。",
        campaignCanceled: "キャンペーンはキャンセルされました。",
        campaignDuplicated: "キャンペーンが正常に複製されました。",
        campaignDeleted: "キャンペーンを削除しました",
        reportGenerated: "レポートが正常に生成されました。",
        errorGeneratingReport: "レポート生成中にエラーが発生しました。",
        errorDuplicate: "キャンペーンの複製中にエラーが発生しました。",
        warningEdit: "編集できるのは、保留中またはキャンセルされたキャンペーンのみです。",
        errorCancel: "キャンペーンをキャンセルできません",
        errorStart: "現在の日付より前の日付でキャンペーンをスケジュールすることはできません",
        errorStartContact: "キャンペーンをスケジュールするには、リンクされた連絡先が必要です",
        errorStartCancel: "スケジュールできるのは、保留中またはキャンセルされたキャンペーンのみです。",
        errorGeneral: "キャンペーンを開始できません"
      },
      warningModal: {
        title: "キャンペーンのお知らせ",
        description: {
          whatsappRisk1: {
            title: "WhatsApp は私の番号をブロックまたは禁止できますか?",
            content: "はい、その可能性は現実であり、真剣に受け止めるべきです。 WhatsApp には厳格なルールがあり、大量メッセージの送信を厳しく監視しています。"
          },
          whatsappRisk2: {
            title: "WhatsApp はスパムに対して一切の寛容をしません。",
            content: "厳格なルールがあり、大量メッセージングを厳重に監視しています。"
          },
          highSpamRisk: {
            title: "注意",
            content: "受信者の 2% があなたの番号を報告したり、メッセージをスパムとしてマークしたりした場合、あなたの番号はブロック/禁止されます。"
          }
        }
      },
      baixarRelatorio: {
        title: "キャンペーンレポート",
        description: {
          generatedAt: "生成日: ",
          page: "ページ： ",
          campaignDetails: {
            id: "ID: {id}",
            status: "ステータス: {status}",
            startDate: "開始日: {date}",
            totalContacts: "連絡先の合計数: {total}",
            delivered: "ショット数: {count}",
            pending: "保留中: {count}",
            failed: "失敗数: {count}"
          },
          tableHeaders: {
            index: "#",
            name: "名前",
            status: "状態",
            message: "メッセージ",
            media: "メディア"
          },
          statusDescriptions: {
            delivered: "配達済み",
            pending: "保留中",
            failed: "失敗"
          },
          placeholders: {
            unknownName: "未知",
            noMessage: "メッセージなし",
            noMedia: "メディアなし"
          },
          notifications: {
            success: "レポートが正常に生成されました。",
            error: "PDF レポートの生成中にエラーが発生しました。"
          },
          fileName: "キャンペーンレポート_{id}.pdf"
        }
      }
    },
    modalCampanha: {
      title: {
        create: "キャンペーンを作成",
        edit: "キャンペーンを編集"
      },
      labels: {
        campaignName: "キャンペーン名",
        startDate: "開始日時",
        session: "送信者",
        delay: "遅れ",
        media: "メディア構成メッセージ",
        message: "メッセージを入力してください",
        messagePreview: "プレビュー",
        firstMessage: "最初のメッセージ",
        secondMessage: "2番目のメッセージ",
        thirdMessage: "3番目のメッセージ",
        variables: "変数",
        emoji: "絵文字",
        seconds: "秒"
      },
      placeholders: {
        message: "メッセージを入力してください"
      },
      validations: {
        required: "必須",
        invalidDate: "現在の日付より前にはできません"
      },
      buttons: {
        cancel: "キャンセル",
        save: "保存"
      },
      notifications: {
        successEdit: "キャンペーンを編集しました！",
        successCreate: "キャンペーンが作成されました!",
        error: "キャンペーンの作成中に問題が発生しましたか?",
        validationError: "すべての必須フィールドが入力されていることを確認してください。",
        errorImage: "画像の読み込みに問題はありますか?"
      },
      emojiPicker: {
        search: "検索...",
        lang: "pt-BR"
      },
      optRadio: {
        msg1: "メッセージ1",
        msg2: "メッセージ2",
        msg3: "メッセージ3"
      }
    },
    listChatflow: {
      title: "フロー",
      addButton: "追加するには",
      status: {
        active: "アクティブ",
        inactive: "非アクティブ"
      },
      actions: {
        edit: "情報を編集する",
        duplicate: "重複フロー",
        open: "オープンストリーム",
        importJson: "Jsonをインポート",
        delete: "消去"
      },
      confirmDelete: {
        title: "このストリームを削除してもよろしいですか?",
        message: "{名前}"
      },
      importJsonDialog: {
        title: "JSONを{name}にインポートする",
        jsonLabel: "JSONを貼り付ける",
        jsonValidationError: "JSONは必須です",
        importButton: "輸入",
        cancelButton: "キャンセル",
        importSuccess: "JSON が正常にインポートされました。",
        importError: "無効な形式です。 JSONを確認してください。"
      }
    },
    modalChatflow: {
      title: {
        create: "フローを作成する",
        edit: "編集フロー",
        duplicate: "重複フロー",
        duplicateSuffix: "（名前：{name}）"
      },
      fields: {
        description: "説明",
        isActive: "アクティブ",
        testNumber: "テスト番号",
        testNumberHint: "自動返信が機能するにはクリーンな状態にしておきます。それ以外の場合は、ここで指定された番号に対してのみ機能します。"
      },
      actions: {
        save: "保存",
        cancel: "キャンセル"
      },
      notifications: {
        created: "新しいフローが作成されました。",
        edited: "ストリームを編集しました。",
        duplicated: "フローが重複しています。"
      }
    },
    chatPrivado: {
      labels: {
        grupo: "グループ"
      },
      toolbar: {
        returnMenu: "メニューに戻る",
        atendimento: "サービス",
        minimize: "減らす",
        groupMembers: "グループメンバー"
      },
      dialog: {
        groupMembers: "グループメンバー"
      },
      chatHeader: {
        online: "オンライン",
        offline: "オフライン",
        noName: "無名",
        noEmail: "メールなし"
      },
      chatFooter: {
        emoji: "絵文字",
        attachFile: "ファイルを添付",
        sendVideoLink: "ビデオ会議のリンクを送信",
        placeholder: "メッセージを入力してください",
        send: "送信する"
      },
      tabs: {
        users: "ユーザー",
        groups: "チーム"
      },
      messages: {
        dateSeparator: "今日",
        downloadTooltip: "ダウンロード: {fileName}",
        read: "取引",
        unread: "未読",
        today: "今日",
        senderMe: "私",
        download: "下がる",
        pdfPlaceholder: "PDFをダウンロード",
        online: "オンライン",
        offline: "オフライン",
        searchPlaceholder: "探すには...",
        usersTab: "ユーザー",
        groupsTab: "チーム",
        noMessages: "メッセージが見つかりません。"
      },
      notifications: {
        errorLoadMessages: "メッセージの読み込み中にエラーが発生しました。",
        fileRejected: "エラー: アップロードされたファイルを確認してください。",
        sendMessageError: "メッセージの送信中にエラーが発生しました。",
        successMessageSent: "メッセージは正常に送信されました。"
      }
    },
    configuracoesSessoes: {
      labels: {
        updateSessions: "更新されたセッション",
        noEvents: "イベントが見つかりません",
        eventCount: "イベント数",
        name: "名前",
        status: "状態",
        session: "セッション",
        number: "番号",
        updatedAt: "最終更新日",
        isDefault: "標準",
        actions: "アクション",
        defaultConnection: "標準接続",
        deleteConnection: "接続を削除",
        setDefault: "デフォルトとして設定",
        confirmDeleteTitle: "注意！！本当に削除しますか?",
        confirmDeleteMessage: "このチャネルで開かれているチャットは閉じられますが、サポート パネルで確認できます。",
        cancel: "いいえ",
        confirm: "はい"
      },
      messages: {
        reloadPage: "ページを更新",
        errorLoadingColors: "色の読み込み中にエラーが発生しました。",
        noColorsStored: "localStorage に色が保存されていません。"
      }
    },
    configuracoesSessoesStatus: {
      statuses: {
        qrcode: {
          title: "QRコードの読み取りを待っています",
          description: "「QRコード」ボタンをクリックし、携帯電話でQRコードをスキャンしてセッションを開始します。"
        },
        disconnected: {
          title: "このチャネルの通信を開始できませんでした。",
          whatsapp: "携帯電話がインターネットに接続されていることを確認してもう一度試すか、新しい QR コードをリクエストしてください。",
          waba: "もう一度接続してみてください。エラーが解決しない場合は、トークンが正しいことを確認してください。",
          telegram: "もう一度接続してみてください。エラーが解決しない場合は、トークンが正しいことを確認してください。",
          instagram: "もう一度接続してみてください。エラーが解決しない場合は、資格情報が正しいことを確認してください。"
        },
        connected: {
          meow: "接続が確立されました: ",
          waba: "接続が確立されました: ",
          whatsapp: "接続が確立されました: ",
          loading: "データを読み込んでいます..."
        },
        pairingTimeout: {
          title: "携帯電話の接続が失われました",
          description: "携帯電話がインターネットに接続され、WhatsApp が開いていることを確認するか、「切断」ボタンをクリックして新しい QR コードを取得してください。"
        },
        opening: {
          title: "接続を確立しています。",
          description: "しばらく時間がかかるかもしれません..."
        }
      },
      labels: {
        lastUpdate: "最終更新日"
      }
    },
    configuracoesChatgpt: {
      labels: {
        enableChatgpt: "ChatGPT統合を有効にする",
        enableChatgptDescription: "有効にすると、システムは ChatGPT からの情報を使用します。",
        enableChatgptAll: "すべてのサービスでChatGPT統合をデフォルトで有効にする",
        enableChatgptAllDescription: "アクティブの場合、システムはすべての通話で ChatGPT からの情報を使用します。"
      },
      notifications: {
        success: "構成が変更されました!",
        error: "構成の変更中にエラーが発生しました。"
      }
    },
    configuracoesLm: {
      labels: {
        enableLm: "LM Studioとの統合を有効にする",
        enableLmDescription: "アクティブになると、システムは LM Studio からの情報を消費します。",
        enableLmAll: "すべてのサービスで LM Studio との統合をデフォルトで有効にする",
        enableLmAllDescription: "アクティブになると、システムはすべてのサービスで LM Studio からの情報を消費します。"
      },
      notifications: {
        success: "構成が変更されました!",
        error: "構成の変更中にエラーが発生しました。"
      }
    },
    configuracoesOllama: {
      labels: {
        enableOllama: "Ollama統合を有効にする",
        enableOllamaDescription: "アクティブな場合、システムは Ollama からの情報を消費します。",
        enableOllamaAll: "すべてのサービスでデフォルトでOllama統合を有効にする",
        enableOllamaAllDescription: "アクティブになると、システムはすべての通話で Ollama からの情報を消費します。"
      },
      notifications: {
        success: "構成が変更されました!",
        error: "構成の変更中にエラーが発生しました。"
      }
    },
    configuracoesDialogflow: {
      labels: {
        enableDialogflow: "Dialogflowを有効にする",
        enableDialogflowDescription: "有効にすると、システムは Dialogflow フローを使用します。",
        enableDialogflowAll: "すべてのサポートに対してDialogflow統合をデフォルトで有効にする",
        enableDialogflowAllDescription: "アクティブの場合、システムはすべての呼び出しで Dialogflow からの情報を使用します。"
      },
      notifications: {
        success: "構成が正常に変更されました。",
        error: "構成の変更中にエラーが発生しました。"
      }
    },
    configuracoesDify: {
      labels: {
        enableDify: "Difyとの統合を有効にする",
        enableDifyDescription: "アクティブになると、システムは Dify からの情報を消費します。",
        enableDifyAll: "すべてのサービスでDify統合をデフォルトで有効にする",
        enableDifyAllDescription: "アクティブな場合、システムはすべての呼び出しで Dify からの情報を消費します。"
      },
      notifications: {
        success: "構成が正常に変更されました。",
        error: "構成の変更中にエラーが発生しました。"
      }
    },
    configuracoesGemini: {
      labels: {
        enableGemini: "Gemini統合を有効にする",
        enableGeminiDescription: "アクティブな場合、システムは Gemini からの情報を消費します。",
        enableGeminiAll: "すべてのサービスでデフォルトでGemini統合を有効にする",
        enableGeminiAllDescription: "アクティブな場合、システムはすべての通話で Gemini からの情報を消費します。"
      },
      notifications: {
        success: "構成が正常に変更されました。",
        error: "構成の変更中にエラーが発生しました。"
      }
    },
    configuracoesDeepseek: {
      labels: {
        enableDeepseek: "Deepseek統合を有効にする",
        enableDeepseekDescription: "アクティブになると、システムは Deepseek からの情報を消費します。",
        enableDeepseekAll: "すべてのサービスでDeepseekの統合をデフォルトで有効にする",
        enableDeepseekAllDescription: "アクティブな場合、システムはすべての呼び出しで Deepseek からの情報を消費します。"
      },
      notifications: {
        success: "構成が正常に変更されました。",
        error: "構成の変更中にエラーが発生しました。"
      }
    },
    configuracoesQwen: {
      labels: {
        enableQwen: "Qwen統合を有効にする",
        enableQwenDescription: "アクティブな場合、システムは Qwen からの情報を消費します。",
        enableQwenAll: "すべてのサービスに対してデフォルトでQwen統合を有効にする",
        enableQwenAllDescription: "アクティブな場合、システムはすべての呼び出しで Qwen からの情報を消費します。"
      },
      notifications: {
        success: "構成が正常に変更されました。",
        error: "構成の変更中にエラーが発生しました。"
      }
    },
    configuracoesClaude: {
      labels: {
        enableClaude: "Claude統合を有効にする",
        enableClaudeDescription: "システムがアクティブになると、Claude からの情報が消費されます。",
        enableClaudeAll: "すべてのサービスでClaude統合をデフォルトで有効にする",
        enableClaudeAllDescription: "アクティブな場合、システムはすべての通話で Claude からの情報を消費します。"
      },
      notifications: {
        success: "構成が正常に変更されました。",
        error: "構成の変更中にエラーが発生しました。"
      }
    },
    configuracoesGrok: {
      labels: {
        enableGrok: "Grok統合を有効にする",
        enableGrokDescription: "アクティブな場合、システムは Grok からの情報を消費します。",
        enableGrokAll: "すべてのサービスに対してデフォルトでGrok統合を有効にする",
        enableGrokAllDescription: "アクティブな場合、システムはすべての呼び出しで Grok からの情報を消費します。"
      },
      notifications: {
        success: "構成が正常に変更されました。",
        error: "構成の変更中にエラーが発生しました。"
      }
    },
    configuracoesEvolution: {
      labels: {
        warningEvo: "Evolution v.2.20.0以上",
        installApi: "Evolution APIを無料でインストールする",
        apiIntegrationUrl: "https://github.com/EvolutionAPI/evolution-api",
        checkApiStatus: "新しいタブでAPIステータスを確認する",
        apiUrl: "API URL (https://subevo.com.br)",
        globalKey: "グローバルキー"
      },
      notifications: {
        success: "構成が正常に変更されました。",
        error: "構成の変更中にエラーが発生しました。データを確認してもう一度お試しください。",
        loadError: "設定の読み込み中にエラーが発生しました。もう一度お試しください。",
        invalidUrl: "続行する前に有効な URL を入力してください。"
      }
    },
    configuracoesgroqCloud: {
      labels: {
        installApi: "GroqCloud APIを無料で登録する",
        apiIntegrationUrl: "https://console.groq.com/",
        apiKey: "APIキー",
        language: "言語",
        model: "モデル",
        enableGroqCloud: "GroqCloudとの統合を有効にする",
        enableGroqCloudDescription: "アクティブになると、システムは Groq Cloud からの情報を消費し、受信した音声を書き起こします。"
      },
      notifications: {
        success: "構成が正常に変更されました。",
        error: "構成の変更中にエラーが発生しました。データを確認してもう一度お試しください。",
        loadError: "設定の読み込み中にエラーが発生しました。もう一度お試しください。",
        invalidUrl: "続行する前に有効な URL を入力してください。"
      }
    },
    configuracaoLanes: {
      title: "レーン",
      addLane: "車線を追加",
      editLane: "レーンを編集",
      deleteLane: "車線を削除",
      deleteConfirmation: "レーン「{lane}」を削除してもよろしいですか?",
      laneDeleted: "レーン「{lane}」が正常に削除されました。",
      columns: {
        id: "#",
        name: "レーン",
        position: "位置",
        actions: "アクション"
      },
      notifications: {
        successDelete: "レーンが正常に削除されました。",
        errorDelete: "レーンの削除中にエラーが発生しました。"
      }
    },
    hub: {
      createAccountInstruction: "hub.notificame.com.brでアカウントを作成し、トークンを生成します",
      tooltip: "HUB 通知（ベータ版）",
      tokenLabel: "あなたのトークンが私に通知します"
    },
    configuracaoMeta: {
      title: "メタ設定",
      webhookMeta: "メタウェブフック",
      webhookTooltip: "メタウェブフック",
      metaTokenLabel: "Meta Webhookトークン",
      testBMTitle: "テストBM",
      testBMDescription: "BMSのステータスを確認するには、以下の詳細を入力してください。",
      testBMTooltip: "テストBM",
      wabaIdLabel: "WABA ID（WhatsappビジネスアカウントID）",
      wabaVersionLabel: "WABA バージョン（Whatsapp Business API バージョン）",
      wabaTokenLabel: "WABA トークン (メタ ビジネス マネージャー トークン)",
      verifyBMButton: "BMをチェック",
      verificationResultTitle: "検証結果",
      verification: {
        verifiedName: "名前確認済み",
        verificationStatus: "検証ステータス",
        phoneNumber: "電話番号",
        qualityRating: "品質評価",
        platformType: "プラットフォームタイプ",
        throughputLevel: "スループットレベル",
        webhookConfigured: "Webhookが設定されました",
        id: "ID"
      },
      notConfigured: "未設定",
      notifications: {
        successVerify: "検証が完了しました！",
        errorVerify: "BM の検証中にエラーが発生しました。",
        successCopy: "リンクをコピーしました!",
        successUpdate: "トークンが正常に更新されました。",
        errorUpdate: "トークンの更新中にエラーが発生しました。"
      }
    },
    configuracaoMotivo: {
      title: "要求",
      addMotivo: "需要を追加する",
      editMotivo: "編集需要",
      deleteMotivo: "削除要求",
      deleteConfirmation: "本当に要求「{reason}」を削除しますか?",
      motivoDeleted: "要求「{reason}」が正常に削除されました。",
      columns: {
        id: "#",
        name: "要求",
        actions: "アクション"
      },
      notifications: {
        successDelete: "要求が正常に削除されました。",
        errorDelete: "需要の削除中にエラーが発生しました。"
      }
    },
    configuracoesN8N: {
      title: "N8N統合設定",
      enableIntegration: "N8Nとの統合を有効にする",
      enableIntegrationCaption: "アクティブな場合、システムは N8N からの情報を消費します。",
      enableIntegrationAllTickets: "すべてのサービスに対してデフォルトでN8N統合を有効にする",
      enableIntegrationAllTicketsCaption: "アクティブな場合、システムはすべての通話で N8N からの情報を消費します。",
      toggleEnabled: "有効",
      toggleDisabled: "無効",
      notifications: {
        success: "設定が正常に更新されました。",
        error: "構成の更新中にエラーが発生しました。"
      }
    },
    configuracaoPagamento: {
      title: "支払い情報",
      paymentLink: "支払いリンク",
      paymentId: "支払いID",
      status: "状態",
      dueDate: "成熟",
      pending: "保留中",
      overdue: "延滞",
      toolbarTitle: "支払い情報",
      notifications: {
        errorFetch: "支払いオプションを一覧表示できません。"
      }
    },
    configuracoesSMS: {
      title: "SMS設定",
      comteleAccount: "comtele.com.brでアカウントを作成し、APIキーを生成します",
      conectaAccount: "Conectaでアカウントを作成し、APIキーを生成します",
      comteleTokenLabel: "Comtele APIキー",
      conectaTokenLabel: "APIキーが接続します",
      comteleTooltip: "SMSコムテレ",
      conectaTooltip: "SMSコネクト",
      notifications: {
        successUpdate: "トークンが正常に更新されました。",
        errorUpdate: "トークンの更新中にエラーが発生しました。"
      }
    },
    configuracoesSMTP: {
      erroEnvioTeste: "テストの送信中にエラーが発生しました。",
      assuntoTeste: "メールテスト",
      mensagemTeste: "これはシステムから送信されたテストメールです。",
      enviarTeste: "テストを送信",
      testeEnviado: "テストが正常に送信されました。",
      testeErro: "テストの送信中にエラーが発生しました。",
      testeEmail: "テストメール",
      testeAssunto: "被験者",
      testeMensagem: "テストメッセージ",
      testeBotao: "テストするにはここをクリック",
      emailDestino: "宛先メール",
      title: "SMTP設定",
      enableSMTP: "SMTPを有効にする",
      enableSMTPCaption: "アクティブになると、システムはユーザーの電子メールに情報を送信します。",
      emailHostLabel: "メールサーバー（ホスト）:",
      emailPortLabel: "SMTPポート",
      emailUserLabel: "メールユーザー:",
      emailPassLabel: "メールパスワード:",
      emailSecure: "セキュリティプロトコル",
      emailSecureCaption: "安全なプロトコルを有効にします。",
      notifications: {
        successUpdate: "設定が正常に更新されました。",
        errorUpdate: "構成の更新中にエラーが発生しました。"
      }
    },
    configuracoesTypebot: {
      title: "タイプボットの設定",
      enableTypebot: "タイプボットを有効にする",
      enableTypebotCaption: "アクティブな場合、システムは Typebot ストリームを消費します。",
      enableAllTickets: "すべてのサービスでTypebotの統合をデフォルトで有効にする",
      enableAllTicketsCaption: "アクティブの場合、システムはすべての呼び出しで Typebot からの情報を使用します。",
      notifications: {
        successUpdate: "設定が正常に更新されました。",
        errorUpdate: "構成の更新中にエラーが発生しました。"
      }
    },
    configuracoesVariaveis: {
      titlePlatform: "プラットフォーム変数",
      platformVariables: {
        name: "名前",
        greeting: "挨拶",
        protocol: "開会プロトコル",
        email: "メールアドレス（ある場合）",
        phoneNumber: "電話",
        kanban: "カンバン（ある場合）",
        user: "係員",
        userEmail: "担当者のメールアドレス",
        firstName: "ファーストネーム",
        lastName: "姓",
        businessName: "企業"
      },
      titleTypebot: "TypeBot変数",
      typebotVariables: {
        nome: "名前",
        numero: "番号",
        atendimento: "チケット番号",
        email: "メールアドレス（ある場合）",
        status: "チケットのステータス",
        canal: "サービスチャネル",
        grupo: "グループケアか否か",
        fullTicket: "すべてのサービスプロパティ"
      }
    },
    configuracoesWebhook: {
      enableWebhook: "Webhookを有効にする",
      enableWebhookCaption: "アクティブになると、システムは定義された Webhook に情報を送信します。",
      webhookUrlLabel: "ウェブフックURL:",
      webhookMessage: "メッセージとサポートを受け取る",
      webhookCreateChannel: "チャンネル/接続を作成する",
      webhookUpdateChannel: "チャネル/接続の更新",
      webhookCreateUser: "ユーザー/連絡先/商談の作成",
      webhookUpdateUser: "ユーザー/連絡先/商談の更新",
      webhookCreateApi: "APIを作成する",
      webhookUpdateApi: "更新API",
      webhookRenewApi: "APIトークンの更新"
    },
    configuracoesWuzapi: {
      title: "Meow API (whatsmeow) 設定",
      installApiLabel: "MEOW APIを無料でインストールする",
      installApiTooltip: "Meow API (whatsmeow) (ベータ版)",
      apiUrlLabel: "API URL (https://github.com/tulir/whatsmeow)",
      checkApiStatus: "新しいタブでAPIステータスを確認する",
      invalidUrlMessage: "続行する前に有効な URL を入力してください。"
    },
    configuracoes: {
      tabs: {
        gerais: "一般設定",
        botsIA: "ボットとAI",
        integracoes: "統合",
        crm: "CRM",
        sessoes: "セッション"
      },
      sidebar: {
        tutoriais: "チュートリアル",
        webchat: "ウェブチャット",
        groqcloud: "グロククラウド",
        grok: "グロク",
        gemini: "ジェミニ",
        qwen: "クウェン",
        claude: "クロード",
        deepseek: "ディープシーク",
        ollama: "オラマ",
        lm: "LMスタジオ",
        payment: "支払い",
        gerais: "設定。一般的な",
        smtp: "SMTP",
        typebot: "タイプボット",
        chatGPT: "GPTチャット",
        n8n: "N8N",
        dify: "ディファイ",
        dialogflow: "ダイアログフロー",
        webhooks: "ウェブフック",
        meta: "ゴール",
        evolution: "進化API",
        wuzapi: "whatsmeow API",
        hub: "ハブ通知",
        sms: "SMS",
        kanban: "カンバンとレーン",
        motivos: "要求",
        variaveis: "変数",
        sessoes: "セッション一覧"
      },
      tooltips: {
        toggleSidebar: "メニューの表示/非表示"
      }
    },
    configuracoesWebchat: {
      copyCodeError: "コードのコピー中にエラーが発生しました",
      sucessCopy: "コードが正常にコピーされました。",
      copyCode: "コードをコピー",
      widgetCode: "ウェブチャットウィジェットコード",
      tokenWarning2: "このトークンは、Web チャットの WebSocket 接続を認証するために使用されます。安全に保管し、共有しないでください。",
      generateNewToken: "新しいトークンを生成する",
      tokenWarning: "WebChat接続にはトークンが必要です。",
      autenticationToken: "認証トークン",
      title: "ウェブチャット設定",
      enableWebchat: "Webチャットを有効にする",
      enableWebchatCaption: "アクティブになると、システムは WebChat を使用します。",
      webchatUrlLabel: "ウェブチャットURL:",
      webchatConfigurado: "ウェブチャットが設定され、使用できる状態になりました。",
      wssFuncionando: "WebSocket 接続は正常に動作しています。",
      gerarWidget: "ウェブサイトに実装するウィジェットを生成できます。",
      wssNaoFuncionando: "Web チャットは設定されていますが、WebSocket 接続が機能していません。",
      verificarWss: "WebSocket サーバーがオンラインでアクセス可能であることを確認します。",
      solicitarInstalacao: "Web チャットを使用するには、システム管理者に Web チャット インターフェイスのインストールを依頼する必要があります。",
      configurarAmbiente: "WSS_URL および WSS_PORT 設定を環境で構成する必要があります。",
      selecionarCanal: "ウィジェットを生成するチャンネルを選択してください",
      gerarWidgetBtn: "ウィジェットを生成",
      widgetGerado: "ウィジェットが正常に生成されました。",
      erroGerarWidget: "ウィジェット生成エラー",
      carregandoCanais: "チャンネルを読み込んでいます...",
      erroCarregarCanais: "チャンネルの読み込みエラー",
      tenantErro: "テナントの読み込み中にエラーが発生しました",
      tokenUpdated: "トークンが正常に更新されました。",
      tokenError: "新しいトークンの生成中にエラーが発生しました。もう一度やり直してください"
    },
    configuracoesModalCampanha: {
      create: "レーンを作成",
      edit: "レーンを編集",
      name: "レーン名",
      position: "位置",
      notifications: {
        created: "レーンを作成しました！",
        updated: "ステップ編集しました!"
      }
    },
    configuracoesModalMotivos: {
      create: "需要を創出する",
      edit: "編集需要",
      name: "需要名",
      notifications: {
        created: "需要が生まれました！",
        updated: "編集を要求します!"
      }
    },
    configuracoesGerais: {
      labels: {
        postmanLink: 'Postman リンク',
        listarPelaUltimaMensagem: "最後のメッセージでサービスを一覧表示する",
        forceReason: "サービス終了時の強制需要定義",
        syncTicketData: "チケットの日付を更新",
        controlFeatures: "機能制御",
        syncMessagesUpdate: "インポートされたメッセージの更新日",
        ignoreIgStories: "Instagramストーリーをミュートする",
        audioPlugin: "オーディオプラグインを使用する（ベータ版）",
        audioModule: "Waves でオーディオモジュールを使用する（ベータ版）",
        showGroupsForAll: "すべてのユーザーにグループを表示",
        persistirMedia: "パーシストメディアダウンロード（ベイリーズ）",
        showClosedForAll: "すべてのユーザーに非公開を表示",
        waitProcessing: "外部統合（Typebot、ChatGPTなど）によるメッセージ処理の待機を有効にする",
        openChat: "ウィンドウ外へのWabaメッセージ送信を有効にする（配信は保証されません）",
        shutdownWallet: "ウォレット化が有効になっている場合は外部統合を無効にする",
        notViewAssignedTickets: "すでに他のユーザーに割り当てられているチケットは表示しない",
        notViewTicketsChatBot: "ChatBotでチケットを表示しない",
        directTicketsToWallets: "ウォレット経由の強制サービス",
        ticketNulo: "ユーザーまたはキューが割り当てられていないチケットを表示する",
        supervisor: "スーパーバイザーの閲覧権限を削除する",
        semRedis: "クイックメッセージ送信を使用する",
        chatbotLane: "チャットボットサービスガイドを有効にする",
        chatbotFix: "サービス上部のピン接続",
        ignoreGroupMsg: "グループメッセージを無視する",
        rejectCalls: "Whatsappで通話を拒否する",
        callRejectMessage: "接続を拒否するときのメッセージ:",
        agruparTickets: "メッセージ履歴を表示",
        transbordo: "メッセージオーバーフロー",
        atualizarNomes: "メッセージを受信したときに名前を更新しない",
        forcarAdmin: "サポートに管理者を強制する",
        signed: "署名制御を無効にする",
        universalCounter: "上部のタブのカウンター（プライベート/グループ）",
        autoClose: "対話なしでサービスの問題を自動的に解決",
        autoCloseTime: "オプションを選択してください（時間（分））",
        autoCloseMessage: "締めくくりのメッセージ",
        ticketLimit: "古い通話をフィルタリング",
        days: "日数",
        ticketLimitDaysAgo: "フィルタリングする日数",
        notificationSilenced: "サウンド通知",
        forbiddenNumbers: "プラットフォーム上でブロックされた番号",
        resetFlow: "チャットボットフローをリセットする",
        maxRetries: "時間メッセージを送信する最大回数",
        privateMessageLimit: "内部チャットのメッセージ数",
        ticketLimitNumber: "参照したチケットの数",
        validateAllContacts: "すべての連絡先を検証",
        forcePendingUser: "現在のユーザーのステータスを保留に変更する",
        chatbotFlow: "サービスボットのアクティブフロー",
        forcePending: "現在のユーザーに保留中のサービスステータスの変更を強制する",
        maxAttemps: "サービス時間メッセージを顧客に送信する必要がある最大回数。",
        limitTickets: "サービス中に参照する必要があるチケットの数。",
        limitePrivate: "サービスごとに内部チャットに読み込む必要があるメッセージの数。",
        erroMessage: "停止メッセージを送信",
        solveMessage: "メッセージを解決する",
        validate: "すべての連絡先を検証",
        minutes: "10分",
        hours: "1時間",
        day: "1日",
        days5: "5日間",
        days10: "10日間"
      },
      captions: {
        postmanLink: "Postman リンクを変更すると、API ページのコレクションが更新されます。",
        listarPelaUltimaMensagem: "このオプションを有効にすると、システムは最後に受信したメッセージごとに通話をリストします。",
        forceReason: "このオプションを有効にすると、サービスを終了するときに需要の定義が要求されます。",
        syncTicketData: "このオプションを有効にすると、システムはチケットの日付を最新のメッセージの時間に更新します。",
        controlFeatures: "このオプションを有効にすると、システムはユーザーのピーク機能と強制終了機能を制御します。",
        syncMessagesUpdate: "このオプションを有効にすると、システムはインポートされたメッセージの日付を元の時間に更新します。",
        ignoreIgStories: "このオプションを有効にすると、Instagram ストーリーは無視されます。",
        audioPlugin: "このオプションを有効にすると、新しいベータ版のオーディオ プラグインが使用されます。",
        audioModule: "このオプションを有効にすると、音波を備えた新しいオーディオ モジュールが使用されます。",
        showGroupsForAll: "このオプションを有効にすると、グループはすべてのユーザーに表示されます。",
        persistirMedia: "このオプションを有効にすると、Unofficial Baileys API 経由で受信したメディアのダウンロードが順次試行されます。",
        showClosedForAll: "このオプションを有効にすると、「Closed」がすべてのユーザーに表示されます。",
        waitProcessing: "サポートで複数のメッセージを受信した場合、システムは最初のメッセージに返信した後にのみ新しいメッセージを処理します。その間に受信されたメッセージは外部統合とやり取りしません。",
        openChat: "会話ウィンドウが開いていない場合でも、テンプレートを送信した後に WABA メッセージを送信できるようにします。メッセージの配信は保証されません。 Wabaのポリシーを見る",
        shutdownWallet: "このオプションを有効にすると、ウォレット化がアクティブで新しいチケットを受信した際に、ChatGPT、Typebot などの外部統合が無効になります。",
        notViewAssignedTickets: "チケット所有者と管理者のみが閲覧できます。",
        notViewTicketsChatBot: "ChatBot によって処理されたチケットをユーザーが見ることはできません。",
        directTicketsToWallets: "クライアントのポートフォリオの所有者にサービスを提供します。",
        ticketNulo: "ユーザーまたはキューが割り当てられていない予定はすべてのユーザーに表示されます。",
        supervisor: "スーパーバイザーは一般的なユーザー ロジックに従います。",
        semRedis: "メッセージはリズムなしで送信されます。",
        chatbotLane: "ChatBots専用のガイドが追加されます。",
        ignoreGroupMsg: "システムはグループに対してチケットを開きません。",
        rejectCalls: "音声通話とビデオ通話では以下のメッセージが届きます。",
        agruparTickets: "チャネルと連絡先に関連付けられているすべてのメッセージを表示します。",
        transbordo: "ユーザーがオフラインの場合、カードベースのサービスがオーバーフローします。",
        atualizarNomes: "受信したメッセージの連絡先名を更新しません。",
        forcarAdmin: "保留中のチケットは管理者に割り当てられます。",
        signed: "ユーザーはサブスクリプションを無効にすることはできません。",
        universalCounter: "開いているチケットカウンターを上部のタブに表示します。",
        autoClose: "アイドル通話は自動的に解決されます。",
        ticketLimit: "古い通話をフィルタリングします。",
        notificationSilenced: "音声通知を受信します。",
        forbiddenNumbers: "プラットフォーム上でブロックされた番号のリスト。",
        validateAllContacts: "システム内のすべての連絡先の数を検証します。",
        resetFlow: "新しいサービスのアクティブ フローをリセットします。",
        maxRetries: "不在メッセージ送信の最大数。",
        privateMessageLimit: "サービスごとの内部チャットのメッセージ数。",
        ticketLimitNumber: "一度に参照されるチケットの数。",
        chatbotFlow: "ボットが新しいサービスに使用するフロー",
        chatbotFlowReset: "チャットボットフローをリセットする",
        chatbotFix: "このオプションを有効にすると、接続はフッターに表示されなくなり、サービス リストの上部に固定されます。",
        forcePending: "このオプションを有効にすると、チケットのステータスがオープンから保留に変更されても、ユーザーはサービスに関連付けられたままになります。",
        maxAttemps: "各サービスごとに不在メッセージを送信できる回数をここに入力します...",
        limitTickets: "サービス画面で検索するチケットの数をここに入力してください...",
        limitePrivate: "内部チャットで検索するメッセージの数をここに入力してください...",
        erroMessage: "このコマンドは、スタックされたメッセージをシステムに送信します。",
        solveMessage: "このコマンドはシステムからエラー メッセージを削除します。",
        validate: "このコマンドは、システム内のすべての連絡先の数を検証します。",
        validating: "すべてのシステム連絡先を検証しています。お待ちください..."
      },
      notifications: {
        updatingMessagesDate: "インポートされたメッセージの日付を更新しています...",
        success: "構成が正常に変更されました。",
        error: "構成の変更中にエラーが発生しました。",
        warningTicketSettings: "他のユーザーに割り当てられたチケット、ChatBot 内のチケット、キューまたはユーザーが割り当てられていないチケットの設定を一緒に使用することはできません。",
        processStarted: "プロセスが開始されました。",
        contactsValidated: "連絡先が検証されました。",
        errorValidatingContacts: "連絡先の検証中にエラーが発生しました",
        sendingMessages: "保留中のメッセージを送信しようとしています。",
        errorSendingMessages: "メッセージの送信中にエラーが発生しました",
        configChanged: "構成が変更されました",
        baileysGroupWarning: "注意: 非公式 Baileys API では、グループの使用時に不安定になる可能性があります。"
      },
      dialogs: {
        confirmationTitle4: "チケットの日付を最新のメッセージの時間に更新しますか?",
        syncTicketData: "このオプションを有効にすると、システムはチケットの日付を最新のメッセージの時間に更新します。",
        confirmationTitle: "システム内に残っているすべてのメッセージを送信/解決しますか?",
        resolvePendingMessages: "システム内の滞留メッセージを解決する",
        sendPendingMessages: "システムに滞留したメッセージを送信する",
        confirmationTitle2: "同期されたメッセージの日付を更新しますか?",
        updateMessagesDate: "インポートされたメッセージの更新日",
        confirmationTitle3: "注意してください。システム内の連絡先番号が多すぎると、WhatsApp がブロックされる可能性があります。すべての連絡先を一括で検証しますか?",
        validateAllContacts: "すべてのシステム連絡先を一括して検証します。"
      }
    },
    configuracaoPagamentoAtraso: {
      title: "支払い情報",
      status: {
        pending: "保留中",
        overdue: "延滞",
        paid: "有料"
      },
      dueDate: "成熟",
      paymentLink: "支払いリンク",
      checkPaymentStatus: "請求書のステータスを確認する",
      invalidUrlMessage: "続行する前に有効な URL を入力してください。"
    },
    configuracaoTenantSmtp: {
      title: "SMTP設定",
      enableSmtp: "SMTPを有効にする",
      enableSmtpCaption: "アクティブになると、システムはユーザーの電子メールに情報を送信します。",
      emailHost: "メールサーバー（ホスト）:",
      emailPort: "SMTPポート",
      emailUser: "メールユーザー:",
      emailPass: "メールパスワード:",
      secureProtocol: "セキュリティプロトコル",
      secureProtocolCaption: "安全なプロトコルを有効にします。",
      successMessage: "構成が正常に変更されました。",
      errorMessage: "構成の変更中にエラーが発生しました。",
      toggleOn: "有効",
      toggleOff: "無効",
      label: "設定。 SMTP"
    },
    contactsModal: {
      titleAdd: "連絡先を追加",
      titleEdit: "連絡先を編集",
      labelName: "名前",
      labelNumber: "番号",
      labelEmail: "Eメール",
      labelCpf: "CPF/CNPJ",
      labelBirthday: "誕生日",
      labelFirstName: "ファーストネーム",
      labelLastName: "姓",
      labelBusinessName: "企業",
      labelMessengerId: "メッセンジャーID",
      labelInstagramPK: "インスタグラムID",
      labelhubWhatsapp: "WhatsAppハブID",
      placeholderhubWhatsapp: "WhatsAppハブID",
      hinthubWhatsapp: "WhatsAppハブID",
      walletSectionTitle: "ポートフォリオ",
      walletNoAvailable: "おっと…ウォレットが利用できません!!",
      tagSectionTitle: "ラベル",
      tagNoAvailable: "おっと…タグが利用できません!!",
      additionalInfoSectionTitle: "追加情報",
      saveButtonLabel: "保存",
      exitButtonLabel: "外出する",
      createSuccessMessage: "連絡先が作成されました!",
      editSuccessMessage: "連絡先を編集しました!",
      removeInfoErrorMessage: "追加情報の削除中にエラーが発生しました。",
      validationErrorMessage: "おっと！エラーを確認してください...",
      errorContact: "連絡先の作成中にエラーが発生しました",
      invalidContact: "無効な連絡先",
      errorUsers: "ユーザーの読み込み中に問題が発生しました",
      errorTags: "ラベルの読み込み中に問題が発生しました",
      placeholderNumber: "+DDI (DDD) 99999 9999",
      hintNumber: "システム内にアクティブな WABA 接続がある場合は、正確な WhatsApp アカウント番号を入力する必要があります。",
      placeholderCpf: "CPF/CNPJ",
      hintCpf: "CPF/CNPJ 番号には、ダッシュやスラッシュなどの特殊文字を含める必要があります。",
      placeholderBirthday: "1990年1月1日",
      hintBirthday: "生年月日は 01/01/1990 の形式で入力する必要があります。",
      placeholderFirstName: "ファーストネーム",
      hintFirstName: "ファーストネーム",
      placeholderLastName: "姓",
      hintLastName: "姓",
      placeholderBusinessName: "企業",
      hintBusinessName: "企業",
      placeholderMessengerId: "メッセンジャーID",
      hintMessengerId: "メッセンジャーID",
      placeholderInstagramPK: "インスタグラムID",
      hintInstagramPK: "インスタグラムID"
    },
    contacts: {
      tableTitle: "連絡先",
      searchPlaceholder: "位置特定",
      walletFilterLabel: "ポートフォリオでフィルタリング",
      tagFilterLabel: "タグでフィルタリング",
      syncContactsLabel: "連絡先を同期",
      syncGroupsLabel: "同期グループ",
      removeDuplicatesLabel: "重複を削除",
      checkDigit: "9桁目チェック（BR）",
      addContactLabel: "連絡先を追加",
      importContactsLabel: "連絡先をインポート",
      importWarning: "ファイルには名前と番号の列が含まれている必要があります",
      exportContactsLabel: "連絡先をエクスポート",
      photoColumn: "写真",
      nameColumn: "名前",
      whatsappColumn: "ワッツアップ",
      businessColumn: "企業",
      telegramColumn: "電報",
      messengerColumn: "メッセンジャー",
      instagramColumn: "インスタグラム",
      hubWaba: "ワバ（ハブ）",
      emailColumn: "Eメール",
      cpfColumn: "CPF",
      birthdayColumn: "誕生日",
      firstNameColumn: "ファーストネーム",
      lastNameColumn: "姓",
      businessNameColumn: "企業",
      walletColumn: "ポートフォリオ",
      validateContact: "連絡先を検証する",
      validateContactWarning: "「連絡先の検証」オプションを選択する場合、連絡先を検証するためにアクティブな接続が必要です。非公式 API で使用する場合、検証する数値が多すぎるとブロックされる可能性があります。",
      tagsColumn: "タグ",
      kanbanColumn: "カンバン",
      actionsColumn: "アクション",
      blockContactColumn: "ブロック連絡先",
      blockChatbotColumn: "チャットボットをブロックする",
      confirmSyncContactsTitle: "注意！！本当に連絡先を同期しますか?",
      confirmSyncContactsMessage: "WhatsApp でこれまでチャットしたすべての連絡先が作成されます。しばらく時間がかかるかもしれません...",
      confirmRemoveDuplicatesTitle: "注意！！重複した連絡先を削除しますか?",
      confirmRemoveDuplicatesMessage: "すべてのチケットとメッセージは、最も古い重複した連絡先に割り当てられます...",
      confirmSyncGroupsTitle: "注意！！本当にグループを同期しますか?",
      confirmSyncGroupsMessage: "WhatsApp でこれまでチャットしたすべてのグループが作成されます。しばらく時間がかかるかもしれません...",
      deleteContactTitle: "注意！！本当に連絡先を削除しますか?",
      deleteContactSuccess: "連絡先が削除されました。",
      syncInProgressMessage: "しばらく時間がかかるかもしれません...",
      blockContactSuccess: "ロックステータスが正常に更新されました。",
      blockContactError: "ロック状態の更新中にエラーが発生しました。",
      blockChatbotSuccess: "チャットボットのブロックステータスが正常に更新されました。",
      blockChatbotError: "チャットボットのブロックステータスの更新中にエラーが発生しました。",
      downloadModelLabel: "テンプレートをダウンロード",
      selectDestiny: "目的地を選択",
      modelDownloadHint: "名前;電話番号;メールアドレス;CPF;生年月日;名;姓;会社名",
      uploadFileLabel: "連絡先をインポート",
      fileUploadHint: "ファイルには名前と番号の列が含まれている必要があります",
      noTagsAvailable: "おっと...タグが作成されませんでした。",
      noTagsAvailableWarning: "システム管理で新しいラベルを登録します。",
      noWalletsAvailable: "おっと…ウォレットが利用できません！",
      downloadCsvHint: "テンプレートをCSV形式でダウンロードします。",
      saveButton: "保存",
      cancelButton: "キャンセル",
      coluumnsButton: "列",
      block: "ブロック",
      blockBot: "チャットボットをブロック",
      queueDestiny: "宛先キュー",
      userDestiny: "対象ユーザー",
      dialog: {
        contact: "接触",
        selectChannel: "サービスを開始するチャネルを選択します。",
        start: "始める",
        cancel: "キャンセル",
        confirmDelete: "本当に連絡先を削除しますか?",
        syncContactsTitle: "連絡先を同期",
        syncContactsMessage: "すべての連絡先が作成されます。しばらく時間がかかるかもしれません...",
        syncGroupsTitle: "同期グループ",
        syncGroupsMessage: "すべてのグループが作成されます。しばらく時間がかかるかもしれません...",
        removeDuplicatesTitle: "重複した連絡先を削除する",
        checkDigitTitle: "ブラジルの数字の9桁目の扱い",
        removeDuplicatesMessage: "すべてのチケットは最も古い連絡先に割り当てられます。",
        checkDigitMessage: "間違った番号への連絡は、チケットやメッセージと同様に削除されます。これは、WhatsApp の一般的な 9 桁目のルールに基づいたブラジルの番号の処理です。 DDD が 30 を超える場合は、通常、9 は付与されません。"
      },
      notifications: {
        existingTicket: "すでにサービスが継続されており、",
        existingTicketDetails: "すでにサービスが進行中です",
        contactDeleted: "連絡先が正常に削除されました。",
        deleteError: "連絡先の削除中にエラーが発生しました。",
        tokenUpdateError: "トークンの更新中にエラーが発生しました。",
        started: "サービス開始",
        importInProgress: "インポート中です。",
        importCaption: "完了すると、ページが更新されます。",
        importSuccess: "連絡先が正常にインポートされました。",
        importError: "連絡先のインポート中にエラーが発生しました。",
        loadQueuesError: "キューの読み込み中にエラーが発生しました。",
        loadSynError: "同期中にエラーが発生しました。",
        loadUsersError: "ユーザーの読み込み中にエラーが発生しました。",
        ticketTransferred: "チケットは正常に転送されました。",
        exportError: "連絡先のエクスポート中にエラーが発生しました。",
        syncContact: "連絡先を更新しています。しばらく時間がかかるかもしれません...",
        syncGroups: "グループを更新中です。しばらく時間がかかるかもしれません..."
      },
      actions: {
        blockBot: "チャットボットをブロックする",
        queueDestiny: "宛先キュー",
        userDestiny: "対象ユーザー"
      }
    },
    customizar: {
      tabs: {
        colors: "色",
        branding: "ブランド"
      },
      title: "アプリケーションをカスタマイズする",
      chooseColors: "色を選択",
      colors: {
        neutral: "ニュートラルカラー",
        primary: "原色",
        secondary: "二次色",
        accent: "ハイライトカラー",
        warning: "警告色",
        negative: "ネガティブカラー",
        positive: "ポジティブカラー",
        light: "ライトカラー"
      },
      saveColors: "色を保存",
      applyColors: "色の変更を適用する",
      logo: {
        title: "ロゴ",
        chooseFile: "ファイルを選択",
        upload: "アップロード",
        current: "現在のロゴ"
      },
      favicon: {
        title: "ファビコン",
        chooseFile: "ファイルを選択",
        upload: "アップロード",
        current: "現在のファビコン"
      },
      video: {
        title: "ビデオ（ホーム）",
        chooseFile: "ファイルを選択",
        upload: "アップロード",
        current: "現在のビデオ"
      },
      appName: {
        title: "アプリケーション名",
        label: "名前",
        update: "名前を更新"
      },
      frontend: {
        rebuildTitle: "ロゴ、ファビコン、名前の変更を適用する",
        warning: "この変更は、自動インストーラーからのデフォルトのフォルダーとユーザーを維持するインストールでのみ機能します。",
        rebuildMessage: "フロントエンドに変更を適用しています。お待ちください... フロントエンドを再構築中です。",
        rebuildButton: "変更を適用"
      },
      notifications: {
        errorVideoSize: "選択したビデオは大きすぎます。最大サイズは5MBです。",
        errorLogo: "ファイル形式が無効です。 JPG、JPEG、PNGのみ許可されます",
        errorIcon: "ファイル形式が無効です。 ICOファイルのみ許可されます",
        successLoadColors: "色が正常に読み込まれました。",
        errorLoadColors: "色の読み込み中にエラーが発生しました。",
        successSaveColors: "色が正常に保存されました。",
        errorSaveColors: "色の保存中にエラーが発生しました。",
        successUploadLogo: "ロゴは正常に送信されました。",
        errorUploadLogo: "ロゴの送信中にエラーが発生しました。",
        successUploadIcon: "ファビコンが正常に送信されました。",
        errorUploadIcon: "ファビコンの送信中にエラーが発生しました。",
        successRebuildFrontend: "フロントエンドが正常に再構築されました。",
        errorRebuildFrontend: "フロントエンドの再構築中にエラーが発生しました。",
        successUpdateAppName: "アプリケーション名が正常に更新されました。",
        errorUpdateAppName: "アプリケーション名の更新中にエラーが発生しました。"
      }
    },
    equipes: {
      title: "チーム",
      columns: {
        id: "#",
        group: "チーム",
        isActive: "アクティブ",
        actions: "アクション"
      },
      actions: {
        addUser: "ユーザーの追加/削除",
        edit: "チームを編集",
        delete: "チームを削除"
      },
      notifications: {
        deleted: "グループ {group} が削除されました。",
        errorLoading: "グループの読み込み中にエラーが発生しました。",
        errorDelete: "グループの削除中にエラーが発生しました。",
        created: "チームが正常に作成されました。",
        updated: "チームが正常に更新されました。"
      },
      dialog: {
        deleteTitle: "注意！！",
        deleteMessage: "グループ「{group}」を本当に削除しますか?"
      },
      modal: {
        titleCreate: "チームを作成",
        titleEdit: "チームを編集",
        nameLabel: "チーム名",
        activeLabel: "アクティブ",
        cancelButton: "キャンセル",
        saveButton: "保存",
        notifications: {
          created: "チームが正常に作成されました。",
          updated: "チームの編集に成功しました!",
          error: "チームの保存中にエラーが発生しました。"
        }
      },
      modalUser: {
        title: "チームユーザーの管理",
        placeholder: "追加するユーザーを選択",
        tooltip: "リストからユーザーを選択または選択解除します。",
        saveButton: "保存",
        closeButton: "閉じる",
        notifications: {
          updated: "ユーザーが更新されました!",
          error: "ユーザーの更新中にエラーが発生しました。"
        }
      }
    },
    etiquetas: {
      title: "タグ",
      columns: {
        id: "#",
        tag: "ラベル",
        color: "色",
        isActive: "アクティブ",
        actions: "アクション"
      },
      notifications: {
        created: "ラベルが正常に作成されました。",
        updated: "ラベルが正常に更新されました。",
        deleted: "タグ {tag} が削除されました。",
        errorLoading: "ラベルの読み込み中にエラーが発生しました。",
        errorDelete: "タグの削除中にエラーが発生しました。"
      },
      dialog: {
        deleteTitle: "注意！！",
        deleteMessage: "本当にタグ「{tag}」を削除しますか?"
      }
    },
    modalEtiqueta: {
      titleCreate: "ラベルを作成",
      titleEdit: "ラベルを編集",
      nameLabel: "ラベル名",
      colorLabel: "色",
      activeLabel: "アクティブ",
      cancelButton: "キャンセル",
      saveButton: "保存",
      notifications: {
        created: "ラベルが正常に作成されました。",
        updated: "ラベルの編集に成功しました。",
        error: "ラベルの保存中にエラーが発生しました。"
      }
    },
    fechamento: {
      title: "別れ",
      messageLabel: "メッセージ",
      userLabel: "ユーザー",
      dateLabel: "日付",
      actionsLabel: "アクション",
      deleteAllButton: "すべて削除",
      searchPlaceholder: "位置特定",
      deleteConfirmation: "本当に「{id}」を削除しますか?",
      deleteAllConfirmation: "本当にすべての Farewell レコードを削除しますか?",
      deleteSuccess: "さようならが正常に削除されました!",
      deleteAllSuccess: "すべての別れが正常に削除されました。",
      notifications: {
        error: "リクエストの処理中にエラーが発生しました。"
      },
      system: "システム"
    },
    modalDespedida: {
      titleCreate: "別れを創る",
      titleEdit: "編集 別れ",
      label: "別れ",
      notifications: {
        created: "さよならの作成に成功しました！",
        updated: "さようなら編集成功しました！",
        error: "別れの保存中にエラーが発生しました。"
      }
    },
    filas: {
      title: "キュー",
      notifications: {
        created: "キューが正常に作成されました。",
        updated: "キューが正常に編集されました。",
        deleted: "キューが正常に削除されました。",
        error: "キューの処理中にエラーが発生しました。"
      },
      confirmDelete: "本当にキュー「{name}」を削除しますか?"
    },
    modalFila: {
      title: {
        create: "キューを作成",
        edit: "編集キュー"
      },
      notifications: {
        created: "キューが正常に作成されました。",
        updated: "キューが正常に編集されました。",
        error: "キューの処理中にエラーが発生しました。"
      },
      labels: {
        name: "キュー名"
      }
    },
    horarioAtendimento: {
      title: "営業時間",
      tooltips: {
        open: "営業時間: 終日営業。不在メッセージは送信されません。",
        closed: "休業：終日休業となります。不在メッセージは時間に関係なく送信されます。",
        schedule: "スケジュール: 施設の営業時間を表します。定められた時間外には不在メッセージが送信されます。",
        important: "**重要: 自動サービス終了後に不在メッセージが送信されます。"
      },
      labels: {
        closed: "閉鎖",
        absenceMessage: "不在メッセージ",
        time: "に",
        holidays: "休日",
        holidayDate: "休日の日付",
        holidayDescription: "休日の説明",
        addHoliday: "休日を追加",
        holidaysInfo: "休日は施設が営業していない日です。これらの日は休業日とみなされます。"
      },
      notifications: {
        scheduleUpdated: "営業時間を更新しました。",
        absenceMessageUpdated: "不在メッセージが更新されました。",
        holidaysUpdated: "休日が正常に更新されました。"
      }
    },
    businessHours: {
      days: {
        0: "日曜日",
        1: "月曜日",
        2: "火曜日",
        3: "水曜日",
        4: "木曜日",
        5: "金曜日",
        6: "土曜日"
      },
      types: {
        O: "開ける",
        C: "閉鎖",
        H: "時間",
        L: "リリース",
        B: "ブロックされました"
      },
      labels: {
        start: "始める",
        end: "終わり",
        to: "それまで"
      },
      notifications: {
        updated: "営業時間が正常に更新されました。"
      },
      warnings: {
        overlap: "スケジュールは重複できません。間隔を調整します。",
        invalidTime: "時間は 00:01 から 23:59 までの範囲で指定する必要があります。",
        invalidHour: "無効な時間"
      }
    },
    kanbanMenu: {
      kanban: "カンバン",
      tags: "ラベル"
    },
    kanbans: {
      contactTitle: "接触",
      title: "サービスの視覚的制御",
      loadingMessage: "お待ちください。カンバン情報を読み込んでいます...",
      attendances: "サービス",
      contacts: "連絡先",
      removeAttendanceTitle: "ダッシュボードからサービスを削除する",
      removeAttendanceMessage: "サービスを削除しますか?",
      startAttendance: "サービスを開始するチャネルを選択します。",
      existingTicketMessage: "{title} ではサービスが継続中です。サービスを開きますか?",
      existingTicketAdminOnly: "{title} ではサービスが継続中です。このサービスを割り当てることができるのは管理者のみです。",
      loadingNewData: "Kanban に新しいデータを読み込んでいます... お待ちください!",
      successEdit: "すべてのカードが正常に編集されました。",
      contactEdited: "連絡先の編集に成功しました。",
      contactEditError: "連絡先の編集中にエラーが発生しました",
      kanbanUpdated: "カンバンが正常に更新されました。",
      openAttendance: "オープンサービス",
      selectChannel: "サービスを開始するチャネルを選択します。",
      contactHasTicket: "{title} ではサービスが継続中です。サービスを開きますか?",
      adminOnlyTicket: "{title} ではサービスが継続中です。このサービスを割り当てることができるのは管理者のみです。",
      successEditCards: "すべてのカードが正常に編集されました。",
      loadingKanban: "Kanban に新しいデータを読み込んでいます... お待ちください!",
      tokenUpdateError: "トークンを更新できません。",
      fetchingContactsError: "連絡先の取得中にエラーが発生しました。",
      noNameAvailable: "名前は利用できません",
      fetchingKanbansError: "カンバンの一覧表示中にエラーが発生しました。"
    },
    tagsKanban: {
      title: "カンバンでのタグの表示",
      description: "表示のみ。カードを操作するときにタグを保存することはできません。",
      loading: "Kanban に新しいデータを読み込んでいます... お待ちください!",
      removeTitle: "ダッシュボードからサービスを削除する",
      removeMessage: "サービスを削除しますか?",
      cardEdited: "連絡先を編集しました!",
      startService: "サービスを開始するチャネルを選択します。",
      serviceStarted: "サービス開始",
      contactError: "連絡先の削除中にエラーが発生しました。",
      kanbanError: "カンバンの一覧表示中にエラーが発生しました。",
      cardsSaved: "すべてのカードが正常に編集されました。",
      saveError: "連絡先の編集中にエラーが発生しました。",
      existingServiceTitle: "継続的なサービス",
      existingServiceMessageUser: "{title} ではサービスが継続中です。このサービスを割り当てることができるのは管理者のみです。",
      existingServiceMessageAdmin: "{title} には進行中のサービスがあります (サービス: {ticketId} - キュー: {queueId})。サービスを開きますか?",
      tokenError: "トークンを更新できません。",
      buttons: {
        yes: "はい",
        no: "いいえ",
        ok: "わかりました"
      }
    },
    cardsTags: {
      title: "タグカード",
      description: "連絡先の詳細情報を表示します。",
      tagsTooltip: "ラベル",
      walletTooltip: "ポートフォリオ",
      actions: {
        whatsapp: "WWebJs サポート",
        baileys: "ベイリーズサービス",
        meow: "ニャーサービス",
        evo: "エボサービス",
        waba: "ワバサービス"
      },
      phoneTooltip: "電話",
      removeTooltip: "取り除く"
    },
    cardsKanbans: {
      title: "カンバンカード",
      description: "連絡先の詳細情報を表示します。",
      tagsTooltip: "ラベル",
      walletTooltip: "ポートフォリオ",
      actions: {
        whatsapp: "WWebJs サポート",
        baileys: "ベイリーズサービス",
        meow: "ニャーサービス",
        evo: "エボサービス",
        waba: "ワバサービス",
        remove: "取り除く"
      },
      phoneTooltip: "電話"
    },
    lanes: {
      title: "カンバンレーン",
      actions: "アクション",
      add: "新しいレーンを追加",
      edit: "レーンを編集",
      deleteConfirm: "本当にカンバン「{name}」を削除しますか?",
      deleteSuccess: "カンバン {name} が正常に削除されました。",
      columns: {
        id: "ID",
        name: "レーン",
        actions: "アクション"
      },
      notifications: {
        loadError: "レーンの読み込み中にエラーが発生しました。",
        deleteError: "車線の削除中にエラーが発生しました。"
      }
    },
    modalLanesKanban: {
      createTitle: "カンバンを作成する",
      editTitle: "カンバンを編集",
      nameLabel: "カンバン名",
      createSuccess: "カンバンが正常に作成されました。",
      updateSuccess: "カンバンが正常に更新されました。",
      notifications: {
        error: "カンバン処理中にエラーが発生しました。"
      }
    },
    modalMensagemRapida: {
      createTitle: "クイックメッセージを作成する",
      editTitle: "クイックメッセージを編集",
      idLabel: "ID",
      keyLabel: "鍵",
      keyHint: "キーは、ユーザーがメッセージを検索するためのショートカットです。",
      messageLabel: "メッセージ",
      placeholder: "メッセージを入力してください",
      sendAsAudio: "録音した音声として送信",
      fileLabel: "ファイルを選択",
      removeFile: "ファイルを削除",
      saveSuccess: {
        create: "クイックメッセージが正常に作成されました。",
        update: "クイックメッセージが正常に更新されました。"
      },
      saveError: "クイックメッセージの保存中にエラーが発生しました。",
      variablesLabel: "変数",
      emojiLabel: "絵文字",
      variablesList: {
        0: {
          label: "名前",
          value: "{{名前}}"
        },
        1: {
          label: "挨拶",
          value: "{{挨拶}}"
        },
        2: {
          label: "プロトコル",
          value: "{{プロトコル}}"
        },
        3: {
          label: "メールアドレス（可能な場合）",
          value: "{{Eメール}}"
        },
        4: {
          label: "電話",
          value: "{{電話番号}}"
        },
        5: {
          label: "カンバン（ある場合）",
          value: "{{カンバン}}"
        },
        6: {
          label: "付き添い者（付き添いの場合）",
          value: "{{ユーザー}}"
        },
        7: {
          label: "担当者のメールアドレス（サービス中の場合）",
          value: "{{ユーザーメールアドレス}}"
        },
        8: {
          label: "名（ある場合）",
          value: "{{ファーストネーム}}"
        },
        9: {
          label: "姓（ある場合）",
          value: "{{苗字}}"
        },
        10: {
          label: "会社名（ある場合）",
          value: "{{ビジネス名}}"
        }
      }
    },
    mensagemRapida: {
      title: "クイックメッセージ",
      add: "クイックメッセージを追加",
      edit: "クイックメッセージを編集",
      create: "クイックメッセージを作成する",
      key: "鍵",
      message: "メッセージ",
      file: "ファイル",
      recordedAudio: "録音された音声",
      noFile: "ファイルなし",
      fileOpen: "ファイルを開く",
      active: "アクティブ",
      inactive: "非アクティブ",
      actions: "アクション",
      deleteConfirmation: "キーメッセージ「{key}」を本当に削除しますか?",
      deleteSuccess: "メッセージは正常に削除されました。",
      saveSuccess: {
        create: "クイックメッセージが正常に作成されました。",
        update: "クイックメッセージが正常に更新されました。"
      },
      saveError: "クイックメッセージの保存中にエラーが発生しました。"
    },
    notas: {
      title: "注記",
      searchPlaceholder: "位置特定",
      dateFilterPlaceholder: "日付でフィルタリング",
      note: "知らせ",
      user: "ユーザー",
      ticket: "サービス",
      date: "日付",
      actions: "アクション",
      noResults: "メモが見つかりません。",
      deleteConfirmation: "本当にメモ「{note}」を削除しますか?",
      deleteSuccess: "メモは正常に削除されました。",
      saveSuccess: {
        create: "メモが正常に作成されました。",
        update: "メモが正常に更新されました。"
      },
      saveError: "メモの保存中にエラーが発生しました。",
      system: "システム"
    },
    modalNotas: {
      titleCreate: "メモを作成",
      titleEdit: "メモを編集",
      noteLabel: "ノート番号",
      ticketLabel: "サービス",
      saveSuccess: "メモは正常に保存されました。",
      saveError: "メモの保存中にエラーが発生しました。"
    },
    modalNotaAtendimento: {
      titleCreate: "メモを作成",
      titleEdit: "メモを編集",
      labelNote: "サービスノート",
      saveSuccess: "メモは正常に保存されました。",
      saveError: "メモの保存中にエラーが発生しました。"
    },
    notificacao: {
      title: "通知",
      add: "通知を追加",
      deleteAll: "すべて削除",
      deleteOne: "通知「{id}」を本当に削除しますか?",
      deleteAllConfirm: "本当にすべての通知を削除しますか?",
      created: "通知が正常に作成されました。",
      updated: "通知が正常に更新されました。",
      deleted: "通知が正常に削除されました。",
      allDeleted: "すべての通知が削除されました。",
      columns: {
        id: "#",
        message: "メッセージ",
        userId: "ユーザーID",
        userName: "ユーザー",
        isRead: "読む",
        createdAt: "日付",
        actions: "アクション"
      },
      isRead: {
        read: "読む",
        unread: "未読"
      }
    },
    modalNotificacao: {
      title: {
        create: "通知を作成",
        edit: "編集通知"
      },
      fields: {
        message: "通知"
      },
      notifications: {
        created: "通知が正常に作成されました。",
        updated: "通知が正常に編集されました。",
        error: "通知の作成または編集中にエラーが発生しました。"
      }
    },
    pagamentoTenants: {
      title: "テナントの支払い",
      loading: "テナントの支払い情報を読み込んでいます。お待ちください...",
      tenantId: "テナントID",
      paymentInfo: "支払い情報",
      columns: {
        id: "支払いID",
        status: "状態",
        dueDate: "成熟",
        bankSlipUrl: "支払いリンク"
      },
      status: {
        pending: "保留中",
        overdue: "延滞"
      },
      actions: {
        toggleTable: "データを表示"
      }
    },
    planos: {
      title: "予定",
      columns: {
        id: "ID",
        value: "価値",
        connections: "接続",
        users: "ユーザー",
        trial: "トライアル",
        trialPeriod: "期間",
        actions: "アクション"
      },
      buttons: {
        add: "プランを追加",
        tokenAsaas: "ウィングストークン",
        viewToken: "トークンを表示"
      },
      tooltips: {
        showToken: "表示トークン"
      },
      status: {
        enabled: "アクティブ",
        disabled: "非アクティブ"
      },
      messages: {
        deleteConfirmation: "プラン「{id}」を本当に削除しますか?",
        tokenUpdated: "トークンが正常に更新されました。",
        tokenUpdateError: "トークンの更新中にエラーが発生しました。"
      }
    },
    modalPlanos: {
      title: {
        edit: "プランを編集",
        create: "プランを作成"
      },
      labels: {
        value: "プランの価値",
        connections: "接続",
        users: "ユーザー",
        trial: "トライアル",
        trialPeriod: "試用期間（日数）"
      },
      warnings: {
        trial: "注意：試用を有効にすると、試用期間の終了後に当社のデータがシステムから削除されます。"
      },
      buttons: {
        cancel: "キャンセル",
        save: "保存"
      },
      notifications: {
        created: "プランが正常に作成されました。",
        updated: "プランが正常に更新されました。"
      }
    },
    protocolos: {
      ticketNotFound: "サービスが見つかりません",
      title: "プロトコル",
      columns: {
        id: "#",
        protocol: "プロトコル",
        userId: "ユーザー",
        ticketId: "サービス",
        createdAt: "日付",
        actions: "アクション"
      },
      filter: {
        search: "位置特定",
        date: "日付でフィルタリング"
      },
      notifications: {
        deleted: "プロトコルが削除されました!",
        error: "さらにプロトコルを読み込む際にエラーが発生しました。"
      },
      confirm: {
        delete: "プロトコル「{protocol}」を本当に削除しますか?"
      },
      buttons: {
        edit: "編集",
        delete: "消去"
      }
    },
    modalProtocolo: {
      title: {
        create: "プロトコルを作成する",
        edit: "プロトコルを編集する"
      },
      fields: {
        protocol: "プロトコル番号",
        ticketId: "サービス"
      },
      notifications: {
        created: "プロトコルが正常に作成されました。",
        updated: "プロトコルが正常に編集されました。",
        error: "プロトコルの保存中にエラーが発生しました。"
      }
    },
    tasks: {
      title: "タスク",
      table: {
        headers: {
          id: "ID",
          status: "状態",
          name: "タスク",
          description: "説明",
          limitDate: "締め切り",
          owner: "責任者",
          priority: "優先度",
          comments: "コメント",
          actions: "アクション"
        },
        status: {
          delayed: "🚩 遅い",
          pending: "🔄 保留中",
          finished: "✅ 完了"
        },
        priority: {
          high: "⚡⚡⚡ 高い",
          medium: "⚡⚡ 平均",
          low: "⚡ダウンロード",
          none: "😉 なし"
        }
      },
      labels: {
        dateFormat: "{日}-{月}-{年}"
      },
      filters: {
        search: "タスクを検索する",
        status: "状態",
        owner: "責任者",
        limitDate: "締め切り",
        noResults: "タスクが見つかりません。"
      },
      modal: {
        createTask: "タスクを作成",
        editTask: "タスクを編集",
        name: "名前",
        description: "説明",
        limitDate: "締め切り",
        responsible: "責任者",
        recurrence: "再発",
        recurrenceTimes: "繰り返し回数",
        status: "状態",
        priority: "優先度",
        comments: "コメント",
        recurrenceOptions: {
          none: "再発なし",
          sevenDays: "7日間",
          thirtyDays: "30日間",
          fortyFiveDays: "45日間",
          sixtyDays: "60日間",
          seventyFiveDays: "75日間",
          ninetyDays: "90日間"
        },
        statusOptions: {
          delayed: "🚩 遅い",
          pending: "🔄 保留中",
          finished: "✅ 完了"
        },
        priorityOptions: {
          high: "⚡⚡⚡ 高い",
          medium: "⚡⚡ 平均",
          low: "⚡ダウンロード",
          none: "😉 なし"
        },
        validation: {
          required: "フィールド{field}は必須です"
        },
        notifications: {
          userLoadError: "ユーザーの読み込み中に問題が発生しました。",
          created: "タスクが正常に作成されました。",
          edited: "タスクが正常に編集されました。",
          error: "タスクの処理中にエラーが発生しました。"
        }
      },
      notifications: {
        finishSuccess: "タスクは正常に完了しました。",
        duplicateSuccess: "タスクが正常に複製されました。",
        checkDelayedError: "期限切れのタスクのチェック中にエラーが発生しました。",
        deleteConfirm: "本当にタスク「{name}」を削除しますか?",
        deleteSuccess: "タスク「{name}」が正常に削除されました。",
        taskCreated: "タスクが正常に作成されました。",
        taskUpdated: "タスクが正常に編集されました。",
        taskDuplicated: "タスクが正常に複製されました。",
        taskCompleted: "タスクは正常に完了しました。",
        taskDeleted: "タスクは正常に削除されました。",
        error: "アクション実行中にエラーが発生しました",
        loadUsersError: "ユーザーの読み込み中に問題が発生しました。",
        loadTasksError: "タスクの一覧表示中にエラーが発生しました。",
        createSuccess: "タスクが正常に作成されました。",
        updateSuccess: "タスクが正常に更新されました。"
      },
      tooltip: {
        conclued: "結論する",
        duplicate: "重複",
        edit: "編集",
        delete: "消去"
      }
    },
    tenantApi: {
      table: {
        title: "テナントAPI",
        columns: {
          id: "ID",
          apiToken: "APIトークン",
          actions: "アクション"
        },
        noData: "テナント API が見つかりません。"
      },
      form: {
        create: "テナントAPIの作成",
        edit: "テナント編集 API"
      },
      modal: {
        confirmDelete: "テナント API「{id}」を削除してもよろしいですか?",
        notifications: {
          created: "テナント API が正常に作成されました。",
          updated: "テナント API が正常に更新されました。",
          deleted: "テナント API が正常に削除されました。"
        }
      },
      routes: {
        createTitle: "API 経由で新しいテナントを作成/編集するためのルート:",
        activateTitle: "API 経由でテナントをアクティブ化/非アクティブ化するルート:",
        showTitle: "API 経由でテナント情報を表示するルート:",
        endpoint: "終点",
        bearerToken: "トークンベアラー",
        body: "体"
      }
    },
    modalTenantApi: {
      title: {
        create: "APIテナントの作成",
        edit: "テナント編集 API"
      },
      form: {
        apiToken: "APIトークン",
        generateToken: "トークンを生成する"
      },
      notifications: {
        created: "テナント API が正常に作成されました。",
        updated: "テナント API が正常に更新されました。",
        error: "テナント API の保存中にエラーが発生しました。"
      }
    },
    tenant: {
      metrics: {
        actions: "メトリクス",
        title: "メトリクス",
        total: "総観客数",
        pending: "保留中のサービス",
        scheduled: "予約済みの予約",
        open: "予約受付中",
        closed: "予約受付終了",
        contacts: "連絡先",
        tickets: "サービス",
        messages: "メッセージ",
        sent: "送信済みメッセージ",
        received: "受信メッセージ",
        averageRating: "平均評価",
        totalTickets: "総観客数",
        totalContacts: "合計連絡先数",
        totalMessages: "合計メッセージ数"
      },
      title: "企業",
      actions: {
        edit: "会社を編集",
        delete: "会社を削除",
        calculateFiles: "会社のファイルサイズを計算する",
        deleteFiles: "会社のファイルを削除する",
        toggleHideUnoficial: "非公式を無効にする"
      },
      columns: {
        id: "#",
        status: "状態",
        name: "名前",
        maxUsers: "ユーザー制限",
        maxConnections: "接続制限",
        hideUnoficial: "非公式を無効にする",
        asaas: "ウィングスアクティブ",
        asaasToken: "ウィングストークン",
        asaasCustomerId: "顧客ID Asaas",
        identity: "身元",
        trial: "テスト",
        trialPeriod: "テスト時間",
        createdAt: "日付",
        actions: "アクション"
      },
      modals: {
        asaasToken: {
          title: "Asaasトークンの変更",
          tokenLabel: "ウィングストークン",
          save: "トークンを保存",
          cancel: "キャンセル"
        }
      },
      notifications: {
        tenantDeleted: "テナント {id} が正常に削除されました。",
        tenantUpdated: "テナント {id} が正常に更新されました。",
        filesSize: "ファイルサイズ: {size} MB",
        deleteFiles: "ファイルが正常に削除されました。",
        deleteError: "ファイルの削除中にエラーが発生しました。"
      },
      confirmation: {
        irreversibleAction: "注意: これは取り返しのつかない操作です。",
        deleteTenant: "本当に会社 {id} を削除しますか?",
        deleteFiles: "本当に会社 {id} のすべてのファイルを削除しますか?"
      },
      hideUnoficial: {
        updated: "テナント {id} が正常に更新されました。",
        updateError: "テナント {id} の更新中にエラーが発生しました。"
      },
      asaasToken: {
        updated: "Asaas トークンが正常に更新されました!",
        updateError: "Asaas トークンの更新中にエラーが発生しました。"
      },
      calcular: {
        size: "ファイルサイズ: {size} MB",
        error: "ファイルサイズの計算エラー"
      },
      limpar: {
        title: "注意: これは取り返しのつかない操作です。",
        confirmMessage: "本当に会社 {id} のすべてのファイルを削除しますか?",
        success: "テナント {id} ファイルが正常に削除されました。",
        error: "テナント ファイルのクリーンアップ中にエラーが発生しました。"
      },
      status: {
        active: "アクティブ",
        inactive: "非アクティブ"
      },
      asaas: {
        enabled: "アクティブ",
        disabled: "非アクティブ"
      },
      trial: {
        enabled: "アクティブ",
        disabled: "非アクティブ"
      },
      list: {
        error: "テナントのリストにエラーが発生しました"
      },
      create: {
        success: "テナント {name} が正常に作成されました。"
      },
      delete: {
        protected: "テナント {id} を削除できません。",
        success: "テナント {id} が正常に削除されました。",
        error: "テナントの削除中にエラーが発生しました: {error}"
      }
    },
    modalTenant: {
      visibleMenu: {
        title: "表示されるメニュー",
        grupos: "グループ",
        disparoMassa: "銃乱射事件",
        kanban: "カンバンとファネル",
        tarefas: "タスク",
        api: "API",
        chatbot: "チャットボット",
        relatorios: "レポート",
        campanhas: "キャンペーン",
        chat: "チャット",
        equipes: "チーム"
      },
      title: {
        create: "テナントの作成",
        edit: "テナントの編集"
      },
      fields: {
        status: "状態",
        name: "名前",
        maxUsers: "ユーザー制限",
        maxConnections: "接続制限",
        identity: "身元",
        asaasToken: "ウィングストークン",
        asaasCustomerId: "顧客ID Asaas",
        trialPeriod: "試用期間"
      },
      trial: {
        title: "トライアル",
        enabled: "アクティブトライアル",
        disabled: "非アクティブなトライアル",
        warning: "注意：試用を有効にすると、試用期間の終了後に当社のデータがシステムから削除されます。"
      },
      asaas: {
        title: "翼",
        enabled: "ウィングスアクティブ",
        disabled: "翼が非アクティブ"
      },
      validation: {
        requiredFields: "必須項目をすべて入力し、会社を有効化します。",
        cannotDeactivateMain: "会社 1 を非アクティブ化できません。"
      },
      notifications: {
        created: "テナントが正常に作成されました。",
        updated: "テナントの編集に成功しました。",
        error: "テナントの保存中にエラーが発生しました。"
      }
    },
    tenantsPk: {
      titles: {
        environmentVariables: "環境変数",
        packageJsonData: "JSONパッケージデータ"
      },
      labels: {
        key: "鍵",
        value: "価値"
      },
      errors: {
        loadEnvData: "環境変数データの読み込みエラー",
        loadPackageData: "パッケージ JSON データの読み込み中にエラーが発生しました"
      }
    },
    tenantQueue: {
      title: "タスクキュー",
      updateQueues: "更新キュー",
      openBullBoard: "オープンブルボード",
      restartBackend: "バックエンドを再起動",
      restartQueues: "キューをリセット",
      queuesUpdated: "キューは10秒ごとに更新されます",
      refreshQueue: "再処理キュー",
      columns: {
        queueName: "キュー名",
        failedCount: "失敗した仕事",
        activeCount: "アクティブな求人",
        waitingCount: "待機中の仕事",
        actions: "アクション"
      },
      dialogs: {
        restartBackendTitle: "注意！！本当にバックエンドを再起動しますか?",
        restartBackendMessage: "このプロセスによりすべてのサービスが再起動されるため、不整合を修正するためにサーバーにアクセスできる場合にのみ実行する必要があります。",
        restartQueuesTitle: "注意！！本当にキューをリセットしますか?",
        restartQueuesMessage: "BullBoard に多数のジョブが滞留しているキューがある場合にのみ実行します。このプロセスはすべての Bull キューを再起動し、バックエンドを再起動せずに最大 5 回実行する必要があります。この制限を超えたら、バックエンドを再起動して、Redis への余分な接続をクリーンアップします。"
      },
      notifications: {
        bullBoardRedirect: "ユーザー: 管理者<br>パスワード: Redisのパスワードを入力してください<br>3秒後にリダイレクトされます"
      }
    },
    terminal: {
      title: "ターミナル",
      placeholder: "ここにコマンドを入力してください...",
      sendButton: "送信する",
      noOutput: "出力は受信されませんでした",
      error: "エラー： ",
      userNotAllowed: "ユーザーは端末へのアクセスを許可されていません"
    },
    usuarios: {
      title: "ユーザー",
      placeholder: "位置特定",
      add: "追加するには",
      email: "Eメール",
      queues: "キュー",
      whatsappAllowed: "接続",
      isOnline: "状態",
      profile: "プロフィール",
      actions: "アクション",
      blockWavoip: "Wavoipをブロックする",
      modals: {
        userManagement: "ユーザーキュー管理",
        whatsappManagement: "ユーザー接続管理",
        deleteConfirmation: "注意！！本当にユーザー「{name}」を削除しますか?"
      },
      notifications: {
        userDeleted: "ユーザー {name} が削除されました。",
        deleteError: "ユーザーを削除できません。",
        error: "追加のユーザーの読み込み中にエラーが発生しました",
        changeStatusInToolbar: "ログインしたユーザーのステータスを変更できません。右上隅にあるプロフィールのオプションを使用します。",
        status1: "ユーザーステータス",
        statusOnline: "オンライン: ユーザーが利用可能",
        statusOffline: "オフライン: ユーザーは利用できません",
        statusReload: "フロントエンドの変更を確認するには、ユーザーはページをリロードする必要があります。"
      },
      profiles: {
        user: "ユーザー",
        super: "スーパーバイザー",
        admin: "管理者",
        superadmin: "スーパー管理者"
      }
    },
    modalFilaUsuario: {
      title: "ユーザーキュー",
      name: "名前",
      email: "Eメール",
      inactive: "（非アクティブ）",
      successMessage: "ユーザーキューが正常に編集されました。"
    },
    modalUsuario: {
      sipConfigInfo: "SIP 構成 (Asterisk、FreeSWITCH、PBX、その他)",
      sipWebRTCInfo: "拡張機能はWebRTCをサポートしている必要があります",
      sipWSSInfo: "拡張機能はWSS（WebSocket Secure）をサポートする必要があります",
      horarioAtendimento: "営業時間",
      configSip: "SIP設定",
      sipEnabled: "SIPを有効にする",
      sipUser: "SIPユーザー",
      sipPassword: "SIPパスワード",
      sipServer: "SIPサーバー",
      sipPort: "SIPポート",
      emailAlreadyExists: "登録エラー: ",
      titleEdit: "ユーザーを編集",
      name: "名前",
      email: "Eメール",
      password: "パスワード",
      profile: "プロフィール",
      blockWavoip: "Wavoipをブロックする",
      visibleMenu: "表示されるメニュー",
      massa: "大量郵送",
      grupo: "グループ",
      chatprivado: "プライベートチャット",
      kanban: "カンバンとファネル",
      tarefas: "タスク",
      sessoes: "チャンネル",
      relatorios: "レポート",
      filas: "キュー",
      equipes: "チーム",
      mensagensrapidas: "クイックメッセージ",
      chatflow: "チャットボット",
      agendamentos: "予約",
      aniversarios: "誕生日",
      fechamento: "終わりに",
      etiquetas: "タグ",
      notas: "注記",
      protocolos: "プロトコル",
      avaliacoes: "レビュー",
      campanhas: "キャンペーン",
      blockWavoipHint: "Wavoipで変更を適用する場合は、ブラウザのキャッシュをクリアする必要があります（Ctrl+Shift+R）",
      successEdit: "ユーザーが編集しました!",
      successCreate: "ユーザーが作成しました!",
      errorLimit: "ユーザー制限に達しました。",
      errorValidation: "おっと！エラーを確認してください..."
    },
    modalWhatsappUsuario: {
      title: "ユーザー接続（ベータ版）",
      name: "名前",
      email: "Eメール",
      successMessage: "ユーザー接続が正常に編集されました。"
    },
    usuariosTenants: {
      title: "ユーザー",
      tenant: "テナント",
      id: "ID",
      name: "名前",
      email: "Eメール",
      profile: "プロフィール",
      actions: "アクション",
      filterPlaceholder: "位置特定",
      deleteConfirmation: {
        title: "注意！！本当にユーザー「{name}」を削除しますか?",
        successMessage: "ユーザー {name} が正常に削除されました。",
        errorMessage: "ユーザーを削除できません"
      }
    },
    modalUsuariosTenants: {
      title: "ユーザーを編集",
      tenantLabel: "テナント",
      nameLabel: "名前",
      emailLabel: "Eメール",
      passwordLabel: "パスワード",
      profileLabel: "プロフィール",
      saveSuccess: "ユーザーが編集しました!",
      createSuccess: "ユーザーが作成しました!",
      validationError: "おっと！エラーを確認してください...",
      userLimitError: "ユーザー制限に達しました。",
      warning: "変更を適用するときは、ブラウザのキャッシュをクリアしてください (Ctrl+Shift+R)。"
    },
    wavoip: {
      title: "リンク一覧",
      subTitle: "Wavoipアカウントのメールアドレスとパスワードを入力してください",
      emailLabel: "Eメール",
      passwordLabel: "パスワード",
      authorizeButton: "接続のリスト表示を許可する",
      callsTitle: "リンク",
      logsDownloaded: "ログが正常にダウンロードされました。",
      confirmClear: "本当にログをクリアしますか?",
      confirmClearMessage: "この操作は元に戻せません。",
      logsCleared: "ログが正常にクリーンアップされました。",
      downloadLogs: "ログをダウンロード",
      clearLogs: "ログをクリアする",
      logsTitle: "ログ",
      logsSubtitle: "Wavoip 接続ログ",
      eventSummary: "イベント概要",
      connectEvents: "接続イベント",
      incomingEvents: "エントリーイベント",
      outgoingEvents: "出口イベント",
      errorEvents: "エラーイベント",
      offer: "提供",
      terminate: "閉鎖",
      devicesTitle: "デバイス",
      resetLogin: "Wavoipログインをリセットする",
      action: "アクション",
      error: "メッセージの認証または一覧表示中にエラーが発生しました",
      columns: {
        id: "ID",
        caller: "番号",
        receiver: "行き先",
        direction: "方向",
        duration: "間隔",
        createdDate: "日付",
        status: "状態",
        link: "アクション"
      },
      columnsDevices: {
        id: "ID",
        idUser: "ユーザーID",
        name: "名前",
        phone: "番号",
        token: "トークン",
        status: "状態"
      },
      direction: {
        outcoming: "実施した",
        incoming: "受け取った"
      },
      status: {
        ended: "閉鎖",
        rejected: "拒否"
      },
      resetMessage: "Wavoip ログインをリセットしています..."
    },
    error404: {
      title: "404",
      subtitle: "おっと…何もない…",
      button: "戻る"
    },
    login: {
      welcome: "いらっしゃいませ！",
      emailPlaceholder: "my@email.com",
      emailError: "有効なメールアドレスである必要があります。",
      passwordLabel: "パスワード",
      validateCaptcha: "ログインを解除するには、スライダーを端までドラッグします。",
      loginButton: "入場するには",
      loginLoading: "入力中...",
      forgotPassword: "パスワードを忘れました",
      resetPasswordTitle: "パスワードを回復する",
      resetPasswordLabel: "メールアドレスを入力してください",
      resetPasswordButton: "送信する",
      resetPasswordSuccess: "パスワード回復メールを送信しました。",
      resetPasswordError: "パスワード回復メールの送信中にエラーが発生しました。",
      captchaValidationMessage: "CAPTCHA が正常に検証されました。",
      captchaErrorMessage: "続行する前に CAPTCHA を検証してください。",
      errorMessage: "ユーザー名とパスワードを正しく入力してください。",
      validateEmailError: "有効なメールアドレスを入力してください。"
    },
    resetPassword: {
      title: "パスワードをリセットする",
      newPasswordPlaceholder: "新しいパスワード",
      confirmPasswordPlaceholder: "パスワードを認証する",
      resetButtonLabel: "リセット",
      loadingMessage: "再定義...",
      successMessage: "パスワードのリセットに成功しました。",
      errorMismatch: "パスワードが一致しません。",
      errorMessage: "パスワードのリセット中にエラーが発生しました。"
    },
    signup: {
      title: "アカウントを作成してください!",
      namePlaceholder: "名前",
      cpfCnpjPlaceholder: "CPF/CNPJ",
      emailPlaceholder: "Eメール",
      mobilePhonePlaceholder: "携帯電話",
      passwordPlaceholder: "パスワード",
      selectPlanPlaceholder: "プランを選択",
      submitButtonLabel: "アカウントを作成する",
      cancelButtonLabel: "ログイン",
      loadingMessage: "作成...",
      validations: {
        requiredFields: "すべてのフィールドに入力してください。",
        invalidCpfCnpj: "CPF または CNPJ が無効です。",
        invalidEmail: "無効なメールアドレスです。",
        invalidPassword: "パスワードは文字、数字、および 1 つの特殊文字を含む 7 文字以上でなければなりません。",
        successMessage: "クライアントが正常に作成されました。",
        errorMessage: "クライアントの作成中にエラーが発生しました"
      },
      planLabel: "値: USD{value} |接続: {connections} |ユーザー: {users}"
    },
    atendimentoChat: {
      selectTicket: "チケットを選択してください!",
      noResults: "結果なし :(",
      noMore: "ロードするものはもうありません:)",
      forwardMessage: "転送メッセージ",
      forwardHint: "連絡先を検索するには、少なくとも 2 文字を入力してください。",
      forwardLimit: "選択できる連絡先は 1 つだけです。",
      messageSent: "メッセージは正常に送信されました。",
      messageFailed: "メッセージを送信できません。もう一度お試しください。",
      forwardMessages: "転送するメッセージ 10 件のうち {count} 件を選択しました。",
      contactNotSelected: "メッセージの送信先の連絡先を選択します。"
    },
    atendimentoChatdialogAgendamentoMensagem: {
      title: "メッセージのスケジュール設定",
      close: "閉じる"
    },
    atendimentoVcard: {
      contactTitle: "連絡先: {名前}",
      selectChannelMessage: "サービスを開始するチャネルを選択します。",
      startButton: "始める",
      attentionTitle: "注意",
      ongoingTicketMessage: "{name} には進行中のサービスがあります (サービス: {ticketId} - キュー: {queueId})。サービスを開きますか?",
      adminOnlyMessage: "{name} ではサービスが継続中です。このサービスを割り当てることができるのは管理者のみです。",
      ongoingTicketError: "トークンを更新できません",
      notifyTicketStarted: "サービス開始 || {name} - チケット: {ticketId}"
    },
    atendimentoModalSMS: {
      title: "SMSを送信",
      messageLabel: "SMS",
      selectServiceLabel: "サービスを選択",
      cancel: "キャンセル",
      send: "送信する",
      noServiceSelected: "サービスを選択してください。",
      comteleSuccess: "Comtele: 送信しました!",
      conectaSuccess: "ConectaStartup: 送信しました!",
      errorSending: "SMS 送信エラー: {error}"
    },
    atendimentoModalNovoTicket: {
      title: "チケットを作成",
      contactPlaceholder: "連絡先を探す",
      contactHint: "連絡先を検索するには、少なくとも 2 文字を入力してください。",
      addContact: "連絡先を追加",
      start: "始める",
      selectDestination: "目的地を選択:",
      queueDestination: "宛先キュー",
      userDestination: "対象ユーザー",
      ticketTransferred: "チケットが譲渡されました。",
      errorLoadingQueues: "キューの読み込み中に問題が発生しました",
      errorLoadingUsers: "ユーザーの読み込み中に問題が発生しました",
      existingTicketMessage: "{name} には実行中のサービスがあります (サービス: {id} - キュー: {queue})。サービスを開きますか?",
      noQueue: "待ち行列なし",
      adminOnlyMessage: "{name} ではサービスが継続中です。このサービスを割り当てることができるのは管理者のみです。",
      confirmStart: "連絡先: {name}。サービスを開始するチャネルを選択します。",
      contactCreated: "連絡先が作成されました!"
    },
    atendimentoMixinSockets: {
      tokenInvalid: "無効なトークンです。ログインページにリダイレクトしています。",
      privateMessage: {
        update: "新しいプライベートメッセージを受信しました。",
        unread: "未読のプライベートメッセージを受信しました。",
        notification: "新しいプライベートメッセージの通知。"
      },
      onlineUsers: "ユーザーをオンラインで確認しています。",
      userOnline: "ユーザーがオンラインになりました。",
      updateStatusUser: "ユーザーのステータスを更新しています。",
      newClient: "新しいクライアントが接続されました。",
      pendingCliente: "新規クライアント保留中",
      client: "お客様： "
    },
    atendimentomixinCommon: {
      note: "📝注意:",
      transfer: "⏩ 転送: ",
      audio: "🔊オーディオ: ",
      buttonNotAvailable: "このボタンはモバイルでのみクリック可能です",
      dateFormat: "日/月/年"
    },
    atendimentoMixinAtualizar: {
      label: "このサービスを評価する",
      rating: {
        0: "悪い",
        1: "通常",
        2: "良い",
        3: "とても良い",
        4: "素晴らしい",
        5: "信じられない"
      },
      notifications: {
        selecioneUmMotivo: "サービスを終了する理由を選択してください。",
        demandaSalva: "要求が正常に保存されました。これでサービスを終了できます。",
        erroSalvarDemanda: "需要を保存できません。",
        erroCarregarMotivos: "理由を読み込めません。",
        forcarDemanda: "サービスを終了するには、需要を定義します。",
        iniciarAtendimento: "サービス開始 || {name} - チケット: {id}",
        espiarAtendimento: "スパイ活動{name} - チケット: {id}",
        avaliacaoEnviada: "評価をサポート {id} に送信しました。お客様が評価を送信した後、サービスは自動的に完了します。",
        avaliacaoErro: "サービス評価を送信できません。",
        ticketEncerrado: "サービスは終了しました！ （チケット{id}）",
        mensagemDespedida: "選択したメッセージが送信され、チケットは 30 秒以内に閉じられます。",
        erroAtualizarStatus: "サービスステータスを更新できません。",
        atendimentoJaIniciado: "この接続のサービスは、開いている/保留中のタブですでに開始されているか、管理者に連絡先オプションで新しいサービスを開くように依頼してください。",
        atendimentoEncerrado: "サービスは終了しました！",
        atendimentoIniciado: "サービス開始しました！",
        retornadoFila: "列に戻ってください！"
      },
      dialogs: {
        iniciar: "サービスを開始します。",
        retornarFila: "キューに戻りますか?",
        encerrar: "サービスを終了しますか?",
        encerrarForcado: "サービスを終了しますか?チケット: {id}",
        mensagemCliente: "顧客 {customer} のチケット #{ticketId} を更新しますか?",
        mensagemCliente2: "このサービスを終了しますか?",
        ticketEncerrar: "サービスを終了しますか?"
      },
      titles: {
        iniciar: "サービスを開始します。",
        retornarFila: "保留中のキューに戻りますか?",
        encerrar: "サービスを終了しますか?",
        encerrarAtendimento: "サービスを終了しますか?",
        encerrarForcado: "サービスを終了しますか?チケット: {id}"
      },
      evaluation: "レビューを送信しました"
    },
    atendimentoMensagemRespondida: {
      labels: {
        mensagemApagada: "メッセージは{date}に削除されました。",
        baixarContato: "ダウンロード お問い合わせ",
        baixarArquivo: "ダウンロード: {filename}",
        visualizarPDF: "ビュー",
        audioInacessivel: "音声は利用できません",
        grupoNome: "グループ: {GroupName}",
        contatoNome: "連絡先: {contactName}"
      },
      errors: {
        erroMensagem: "メッセージの処理中にエラーが発生しました。",
        erroAudio: "オーディオの読み込み中にエラーが発生しました。",
        erroDownload: "ファイルのダウンロード中にエラーが発生しました。"
      }
    },
    atendimentoMensagemChat: {
      noName: "名前なし",
      system: "システム",
      labels: {
        atencao: "注意！！このメッセージを再送信してもよろしいですか?",
        processoReenvio: "このプロセスは、システム内の保留中のメッセージを再送信しようとします。",
        processoIniciado: "プロセスが開始されました。",
        tentandoEnvio: "保留中のメッセージを送信しようとしています。",
        erroEnvio: "メッセージの送信中にエラーが発生しました: {error}",
        deletarAtencao: "注意！！本当にメッセージを削除しますか?",
        deletarAviso: "古いメッセージはクライアントから削除されません。",
        deletarErro: "メッセージを削除できません。",
        mensagemSincronizada: "同期メッセージ: {timingSync}",
        mensagemEditada: "編集済み: {contentMessage}",
        mensagemApagada: "メッセージは{date}に削除されました。",
        downloadContato: "ダウンロード お問い合わせ",
        baixarArquivo: "ダウンロード: {filename}",
        mensagemNaoEntregue: "メッセージは配信されませんでした",
        mensagemAgendada: "スケジュールされたメッセージ",
        enviadoCancelado: "提出がキャンセルされました: {date}",
        criadoEm: "作成日: {date}",
        programadoPara: "予定日: {date}",
        facaDownload: "ファイルをダウンロードする",
        editarMensagem: "メッセージを編集"
      },
      errors: {
        erroAudio: "オーディオの読み込み中にエラーが発生しました。",
        erroMensagem: "メッセージの処理中にエラーが発生しました。",
        erroDownload: "ファイルのダウンロード中にエラーが発生しました。",
        maximoMensagens: "最大 10 件のメッセージが許可されます。"
      },
      dialogs: {
        reenviarTitulo: "メッセージを再送信",
        reenviarMensagem: "この保留中のメッセージを再送信しますか?",
        deletarTitulo: "メッセージを削除",
        deletarMensagem: "このメッセージを本当に削除しますか?古いメッセージはクライアントから削除されません。"
      }
    },
    atendimentoItemTicketPainel: {
      labels: {
        atender: "会うために",
        espirar: "スパイ",
        usuario: "ユーザー: {ユーザー名}",
        canalRemovido: "チャンネルを削除しました",
        atendimentoResolvido: "サービス解決",
        chatbotAtendendo: "チャットボットサービス",
        fila: "キュー: {queuename}",
        etiquetas: "タグ: {tags}",
        carteiras: "ウォレット: {wallets}",
        espiarAtendimento: "サービスを表示: {idTicket}"
      },
      status: {
        aberto: "開ける",
        pendente: "保留中",
        resolvido: "解決済み"
      },
      errors: {
        erroInformacoes: "{typeInformation} の取得中にエラーが発生しました: {error}"
      }
    },
    atendimentoItemTicket: {
      labels: {
        atender: "会うために",
        atendimentoResolvido: "サービス解決",
        chatbotAtendendo: "チャットボットサービス",
        forcarFechamento: "強制終了（お別れ・評価・要求なし）",
        espiarAtendimento: "スパイサービス: {id}",
        usuario: "ユーザー: {ユーザー名}",
        etiquetas: "タグ:",
        kanban: "カンバン: {kanbanName}",
        semFoto: "チャンネルを削除しました",
        espiar: "スパイ",
        fecharTicketSemDespedida: "強制終了（お別れ・評価・要求なし）"
      },
      status: {
        aberto: "開ける",
        pendente: "保留中",
        resolvido: "解決済み"
      },
      errors: {
        erroInformacoes: "{typeInformation} から情報を取得中にエラーが発生しました: {error}",
        erroRemoverFoto: "ヌル写真の削除中にエラーが発生しました: "
      },
      dialogs: {
        fecharTitulo: "注意",
        fecharMensagem: "チケットを強制的に閉じますか?"
      }
    },
    inputMensagem: {
      labels: {
        nothingHere: "注意...ここには何もありません!",
        nothingHereDescription: "表示するクイックメッセージや添付ファイルはありません。",
        erroAnexar: "ファイルの添付エラー",
        anexoEnviado: "添付ファイルは正常に送信されました。",
        selecioneArquivo: "ファイルを選択",
        preview: "プレビュー",
        anexarArquivo: "ファイルを添付",
        caption: "キャプション",
        emoji: "絵文字",
        templates: "テンプレート",
        digiteMensagem: "ここに入力してください...",
        enviarArquivo: "複数のファイルを送信",
        enviarArquivoCaption: "キャプション付きファイルを送信",
        enviarFigurinha: "ステッカーを送る",
        enviarEmoji: "絵文字",
        enviarMensagem: "メッセージを送信",
        enviarAudio: "音声を送信",
        enviarLinkVideo: "ビデオ会議リンクを送信",
        enviarMarcacaoFantasma: "ゴーストマークアップを送信",
        enviarMarcacao: "予約を送信",
        enviarBotoes: "送信ボタン",
        enviarListas: "リストを送信",
        enviarTemplate: "テンプレート",
        removerMidiaMensagemRapida: "クイックメッセージからメディアを削除する",
        cancelarGravacao: "録音をキャンセル",
        enviarGravacao: "録音を送信",
        gravacaoIniciada: "録音開始",
        gravacaoParada: "録画を停止しました",
        mensagemRapida: "クイックメッセージ",
        mensagemMarcacao: "マークアップメッセージ",
        mensagemMarcacaoFantasma: "ゴーストマーキングメッセージ",
        videoGravacao: "ビデオ録画",
        arquivo: "ファイル： ",
        voz: "声： ",
        semMidia: "メディアなし",
        sim: "はい",
        nao: "いいえ",
        dataHoraAgenda: "予約日時",
        desativarAssinatura: "サブスクリプションを無効にする",
        ativarAssinatura: "サブスクリプションを有効にする",
        selecioneParticipantes: "参加者を選択",
        botao: "ボタン",
        botao1: "ボタン1",
        botao2: "ボタン2",
        botao3: "ボタン3",
        header: "ヘッダ",
        title: "タイトル",
        footer: "ベースボード",
        title1: "列1のタイトル",
        title2: "列2のタイトル",
        title3: "列3のタイトル",
        title4: "列4のタイトル",
        title5: "列5のタイトル",
        description1: "説明列1",
        description2: "説明列2",
        description3: "説明列3",
        description4: "説明列4",
        description5: "説明列5",
        templateChoose: "テンプレートを選択",
        startRecord: "録画を開始",
        stopRecord: "録画を停止",
        sendRecord: "録音を送信"
      },
      dialogs: {
        confirmarEnvio: "送信確認: 入力",
        cancelarEnvio: "キャンセル: ESC"
      },
      errors: {
        arquivoRejeitado: "サイズまたはタイプが互換性がないため、ファイルは拒否されました。",
        gravacaoErro: "ビデオまたはオーディオの録画中にエラーが発生しました。"
      }
    },
    atendimentoInputScript: {
      pendingMessageSended: "しばらくお待ちください...メッセージを送信しています",
      micPermissionDenied: "マイクの許可が拒否されました",
      scheduleError: "メッセージをスケジュールするには、「スケジュールの日付/時刻」フィールドに入力します。",
      sendMessage: "メッセージを送信",
      scheduleMessage: "スケジュールメッセージ",
      recordAudio: "音声を録音する",
      stopRecording: "録画を停止",
      cancelRecording: "録音をキャンセル",
      startRecording: "録音を開始",
      prepareMedia: "メディアの発送準備",
      invalidFile: "無効なファイルです!",
      fileAcceptedFormats: "受け入れ可能な形式: {formats}",
      sendingMessage: "メッセージを送信しています...",
      errorSendingMessage: "メッセージの送信中にエラーが発生しました",
      invalidMessage: "無効なメッセージ",
      customSchedule: "カスタムスケジュール",
      in30Minutes: "30分で",
      tomorrow: "明日",
      nextWeeks: "来週",
      uploadFile: "ファイルを送信",
      attachFile: "ファイルを添付",
      previewImage: "画像を表示",
      dragFileHere: "ファイルをここにドラッグ",
      selectAll: "すべて選択",
      schedulePlaceholder: "予約日時フィールドを入力してください",
      videoRecordingError: "ビデオ録画の開始中にエラーが発生しました",
      audioRecordingError: "音声録音の開始中にエラーが発生しました",
      filePreviewError: "ファイルプレビューの読み込み中にエラーが発生しました",
      messageScheduled: "メッセージのスケジュール設定に成功しました",
      messageError: "メッセージ処理エラー",
      headerUrl: "ヘッダーURL",
      namedVariable: "変数値",
      templateSuccess: "テンプレートは正常に送信されました",
      templateError: "テンプレートの送信エラー",
      ghostMessageSuccess: "ゴーストタグメッセージが正常に送信されました",
      ghostMessageError: "ゴーストタグメッセージの送信中にエラーが発生しました",
      mentionAllSuccess: "予約メッセージが正常に送信されました",
      mentionAllError: "タグメッセージの送信中にエラーが発生しました",
      previewTitle: "画像を{contactName}に送信します",
      noFilesToSend: "アップロードするファイルがありません",
      emptyMessageError: "存在しないメッセージ",
      multipleQuickMessagesError: "複数のクイックメッセージが見つかりました。 1つ選択するか、メッセージから一意のキーを入力してください",
      noQuickMessageFoundError: "/ は、クイックメッセージを送信したいが、メッセージが見つからなかったことを示します。 / を登録または削除して、メッセージを入力します。",
      dataMessage: "送信されるデータを入力してください",
      messageValidationError: "メッセージの長さは 1 〜 60 文字にする必要があります。",
      buttonValidationError: "ボタンの最大文字数は 20 文字です。",
      duplicateButtonError: "ボタンに重複した値を設定することはできません。",
      missingFieldsError: "送信するデータを入力してください。"
    },
    atendimentoInfoCabecalho: {
      menuAction: "メニューアクション",
      contactInfo: "連絡先",
      assignedTo: "帰属先:",
      ticketNumber: "チケット番号:",
      reopenTicket: "チケットを再開する",
      messageScheduling: "メッセージのスケジュール設定",
      returnToQueue: "チケットをキューに戻す",
      resolveTicket: "解決する",
      transfer: "移行",
      chatbot: "チャットボット",
      channel: "チャネル",
      channels: "チャンネル",
      resolve: "解決する",
      reopenCall: "Wavoip通話を再開する",
      scheduleMessage: "スケジュールメッセージ",
      actions: "アクション",
      selectDestination: "目的地を選択:",
      ticket: "チケット",
      destinationQueue: "宛先キュー",
      destinationUser: "対象ユーザー",
      destinationChatbot: "ターゲットチャットボット",
      destinationChannel: "ターゲットチャネル",
      alreadyAssigned: "チケットは既に選択されたユーザーに属しています。",
      alreadyAssignedToYou: "チケットはすでにそのユーザーに属しています。",
      alreadyInQueueAndUser: "チケットはすでにこのキューとユーザーに属しています。",
      transferredToChatbot: "チケットをチャットボットに転送",
      transferredToChannel: "チケットをチャネルに転送しました",
      transferredToQueue: "チケットが譲渡されました。",
      loadingQueuesError: "キューの読み込み中に問題が発生しました",
      loadingUsersError: "ユーザーの読み込み中に問題が発生しました",
      loadingChatbotsError: "チャットボットの読み込み中に問題が発生しました",
      loadingChannelsError: "チャンネルの読み込み中に問題が発生しました",
      ticketOpen: "開ける",
      ticketClosed: "閉鎖",
      transferError: "転送できません",
      checkTicketError: "この連絡先には既にオープン/保留中のチケットが存在します。"
    },
    generalSupport: {
      looginForWarning1: "検索中はチケットは更新されません。",
      looginForWarning2: "更新するにはフィールドをクリアしてください...",
      lookingFor: "ID、名前、番号で検索しています...",
      closingForecast: "終値予測",
      status: "状態",
      createdAt: "作成年",
      opportunities: "ログ",
      funil: "漏斗",
      ticketFunil: "ファネルにステップを作成する",
      privateChat: "プライベート",
      groupChat: "グループ",
      searchMessage: "検索メッセージ",
      searchTicket: "援助を求める",
      notes: "注記",
      number: "番号",
      message: "メッセージ",
      placeholderNumber: "+DDI (DDD) 99999 9999",
      hintNumber: "システム内にアクティブな WABA 接続がある場合は、正確な WhatsApp アカウント番号を入力する必要があります。",
      ticketNotes: "サービスノート",
      evaluation: "評価",
      ticketEvaluation: "サービス評価",
      markasNoRead: "未読としてマーク",
      markasRead: "既読にする",
      businessName: "会社名",
      lastName: "姓",
      firstName: "ファーストネーム",
      profile: "プロフィール",
      logout: "外出する",
      activate: "活性化",
      deactivate: "無効にする",
      toggleDarkMode: "ダークモード",
      viewTickets: "チケットを見る",
      returnMenu: "メニューに戻る",
      taskCreate: "タスクを作成",
      inernalChat: "社内チャット",
      privateChats: "プライベート会話",
      groupChats: "グループチャット",
      advancedFilter: "高度なフィルター",
      filterByQueues: "キュー",
      filterByConnections: "接続（ベータ版）",
      filterByUser: "ユーザー（ベータ版）",
      filterByTags: "タグ（ベータ版）",
      filterByKanban: "カンバン（ベータ版）",
      openTickets: "開ける",
      pendingTickets: "保留中",
      resolvedTickets: "解決済み",
      unreadTicketsOnly: "未読メッセージのあるチケットのみ",
      advancedFilterNotice: "フィルターを使用する場合は、上のボタン「さらにサービスを読み込む」をクリックする必要があります。",
      scheduleMessages: "スケジュールされたメッセージ",
      scheduledFor: "予定：",
      extractConversations: "会話の抽出",
      downloadPDF: "PDFファイルをダウンロード",
      difyDescription: "アクティブになると、システムはDifyを消費します",
      lmDescription: "アクティブになると、システムはLM Studioを消費します",
      grokDescription: "アクティブになると、システムはGrokを消費します",
      geminiDescription: "システムがアクティブになると、ジェミニを消費します",
      deepseekDescription: "有効になると、システムはDeepseekを消費します",
      qwenDescription: "起動すると、システムはQwenを消費します",
      claudeDescription: "システムが起動すると、クロードを消費します",
      ollamaDescription: "システムがアクティブになると、オラマを消費します",
      clearKanban: "クリアカンバン",
      reason: "要求",
      clearReason: "明確な需要",
      value: "価値",
      blockContact: "ブロック連絡先",
      blockChatbot: "チャットボットをブロックする",
      tags: "タグ",
      kanban: "カンバン",
      chatgptDescription: "アクティブな場合、システムはChatGPTを消費します",
      dialogflowDescription: "アクティブになると、システムはDialogFlowを消費します",
      typebotDescription: "アクティブになると、システムはタイプボットを消費します",
      n8nescription: "アクティブになると、システムはN8Nを消費します",
      private: "プライベート",
      groups: "グループ",
      chatbot: "チャットボット",
      n8nDescription: "アクティブになると、システムはN8Nを消費します",
      contacts: "連絡先",
      openWavoip: "Wavoipを開く",
      startNew: "単一の会話を開始する",
      loadMore: "さらに通話を読み込む",
      reverseOrder: "チケットの逆順",
      protocol: "プロトコル",
      ticketProtocol: "サービスプロトコル",
      syncHistory: "同期履歴",
      log: "ログ",
      noTagsAvailable: "おっと...タグが作成されませんでした。",
      noTagsAvailableWarning: "システム管理で新しいラベルを登録します。",
      noWalletsAvailable: "おっと…ウォレットが利用できません！",
      wallets: "ウォレット",
      filter: {
        queues: "キュー",
        whatsapp: "繋がり",
        users: "ユーザー",
        tags: "タグ",
        kanbans: "カンバン"
      },
      toggleFilterOptions: "フィルターオプションの表示/非表示",
      addTag: "タグを追加",
      addWallet: "ウォレットを追加",
      markAsRead: "既読にする",
      markAsUnread: "未読としてマーク",
      sanitizeContact: "接触部分を消毒する",
      logsticket: "チケットログ",
      contactSanitizeNotice: "このルーチンはユーザーを再作成し、その連絡先に関連付けられているすべてのチケットを閉じます。",
      addValue: "付加価値",
      ticketProtocols: "サービスプロトコル",
      ticketsEvaluations: "サービス評価",
      evaluationAverage: "平均評価",
      evaluationNotConclusive: "評価は正常に完了しませんでした",
      contactDetails: {
        title: "連絡先",
        reduceMenu: "メニューを折りたたむ",
        name: "名前",
        phone: "電話",
        email: "Eメール",
        cpf: "CPF",
        birthday: "誕生日",
        businessName: "企業",
        firstName: "ファーストネーム",
        lastName: "姓",
        edit: "編集",
        call: "ワヴォイプ",
        asterisk: "SIP",
        telephony: "電話",
        sms: "SMS"
      },
      logs: {
        contactLogs: "連絡ログ",
        ticketLogs: "チケットログ",
        evaluationLogs: "評価ログ",
        protocolLogs: "プロトコルログ",
        noteLogs: "ノートログ"
      }
    },
    rating: {
      poor: "悪い",
      fair: "通常",
      good: "良い",
      veryGood: "とても良い",
      excellent: "素晴らしい",
      incredible: "信じられない"
    },
    generalSupportScript: {
      sendMessage: "メッセージを送信",
      sendingMessage: "メッセージを送信しています...",
      messageSent: "メッセージを送信した番号: ",
      messageSendError: "個別メッセージの送信中にエラーが発生しました: ",
      closeModal: "モーダルを閉じる",
      error: "エラー",
      success: "成功",
      notificationPosition: "トップ",
      notificationColorPositive: "ポジティブ",
      notificationColorNegative: "ネガティブ",
      downloadPDF: "PDFをダウンロード",
      downloadingPDF: "PDF をダウンロードしています...",
      errorDownloadingPDF: "メッセージのダウンロード中にエラーが発生しました",
      reportTitle: "メッセージレポート - サポート",
      protocolLabel: "プロトコル",
      ticketIdLabel: "チケットID",
      whatsappIdLabel: "WhatsApp ID",
      channelLabel: "チャネル",
      footerGeneratedOn: "生成日",
      contactInfo: "連絡先",
      nameLabel: "名前",
      numberLabel: "番号",
      profilePicLabel: "プロフィール写真",
      messageFrom: "メッセージ",
      dateTimeLabel: "日付/時刻",
      userIdLabel: "ユーザーID",
      messageBody: "メッセージ本文",
      separatorLine: "区切り線",
      saveFileName: "サービス_",
      termsAcceptanceNotification: "スーパー管理者に会社の利用規約に同意するよう依頼します。",
      tenantWithFalseAcceptTermsNotification: "スーパー管理者にテナントの利用規約に同意するよう依頼する",
      acceptTermsSuccess: "ドメインの利用規約が承認されました",
      errorAcceptingTerms: "利用規約の同意エラー",
      notifyActionClose: "閉じる",
      tenantId: "テナントID",
      superadminProfile: "スーパー管理者",
      tenantNotFound: "テナントが見つかりません",
      deleteNoteConfirmation: "本当にメモ「${note.notes}」を削除しますか?",
      deleteNoteSuccess: "メモ ${note.notes} が削除されました。",
      attentionTitle: "注意",
      noLabel: "いいえ",
      yesLabel: "はい",
      autoCloseWarning: "サポート ${ticket.id} は、${time} 分以上やり取りがなかったため、自動的に解決されました。",
      autoCloseEnabled: "自動応答が有効になりました",
      autoCloseDisabled: "自動応答が無効になっています",
      noInteraction: "相互作用なし",
      timeExceeded: "時間超過",
      ticketsLoaded: "充実したサービス！",
      ticketsLoadedTabs: "開いているタブ、保留中のタブ、閉じたタブにサービスが読み込まれました。",
      attention: "注意",
      syncOldMessagesWarning: "本当にメッセージ履歴を同期しますか?",
      syncOldMessagesHint: "正の数のみが許可されます",
      syncOldMessagesSuccess: "しばらくお待ちください。システムはユーザー ${ticketFocado.contact.number} の ${value} 件のメッセージをインポートします。",
      invalidValue: "ユーザーが入力した値が無効であるか、指定されていません。",
      sendProtocolConfirmation: "このサービスのプロトコルを送信しますか?",
      protocolSent: "プロトコル ${protocol} がサポート ${ticketFocado.id} に送信されました",
      protocolError: "サービス プロトコルを送信できませんでした。",
      limitMessagesLabel: "インポートできるメッセージの制限",
      loading: "読み込み中...",
      ratingMessageTitle: "このサービスを評価してください:",
      notificationMessageFrom: "{data.ticket.contact.name} からのメッセージ",
      loadMoreTicketsMessage: "チケット リストの最後まで到達すると、新しいリクエストがすべてのタブ (ある場合) に読み込まれます。このアクションは 3 秒ごとに繰り返されます。",
      companyInactive: "あなたの会社は非アクティブです。",
      contactAdmin: "システム管理者に問い合わせてください。",
      logoutError: "ログアウトできません",
      tenantInactiveMessage: "会社は非アクティブです。まもなく切断されます。",
      sessionExpired: "セッションの有効期限が切れました。ログインにリダイレクトされます。",
      deleteMessageConfirmation: "本当にメッセージを削除しますか?",
      deleteMessageWarning: "古いメッセージはクライアントから削除されません。",
      deleteError: "メッセージを削除できません",
      loadUsersError: "ユーザーの読み込み中に問題が発生しました",
      loadUserError: "ユーザーの読み込み中に問題が発生しました",
      loadError: "データを保存中にエラーが発生しました: ",
      contactSanitizeSuccess: "連絡先が正常に消毒されました...",
      contactSanitizeError: "連絡先のサニタイズ中にエラーが発生しました...",
      loadMessage: "チケットの読み込みが完了するまでお待ちください...",
      confirmExitTitle: "このページを離れてもよいですか?",
      confirmExitMessage: "このページを離れると、接続の制御が失われます。"
    },
    dashTickets: {
      noQueue: "待ち行列なし",
      consultTicketsError: "サービスへの相談時にエラーが発生しました",
      open: "開ける",
      tickets: "サービス",
      panelTitle: "サービスパネル",
      filtersButtonLabel: "フィルター",
      closeOpenTicketsButtonLabel: "空いている予定を閉じる",
      closePendingTicketsButtonLabel: "保留中のコールを閉じる",
      transferTicketButtonLabel: "ユーザー間の転送サービス",
      markAllAsReadButtonLabel: "すべてのメッセージを既読にする",
      filtersTitle: "フィルター",
      dateStartLabel: "始める",
      dateEndLabel: "終わり",
      showAllLabel: "（管理者） - すべて表示",
      viewTypeLabel: "表示タイプ",
      updateButtonLabel: "更新するには",
      visionButtonLabel: "ビジョン",
      selectDestinationQueueLabel: "宛先キュー",
      selectUserLabel: "対象ユーザー",
      transferWithoutQueueLabel: "待ち時間なしですべての予約を転送する",
      transferBetweenUsersLabel: "ユーザー間の転送サービス",
      resolvePendingTicketsLabel: "保留中のリクエストをすべて解決する",
      resolveOpenTicketsLabel: "すべてのオープンコールを解決する",
      selectSourceUserLabel: "ソースユーザー",
      attentionMessage: "注意：ユーザーは同じキューにアクセスできる必要があります",
      actionInMassMessage: "これは一括操作であり、元に戻すことはできないことにご注意ください。",
      transferTicketsConfirmation: "待ち時間なしですべての予約を転送する",
      closeTicketsConfirmation: "保留中のリクエストをすべて解決する",
      closeOpenTicketsConfirmation: "すべてのオープンコールを解決する",
      userSelectionError: "保留中のサービスのユーザーと宛先キューを選択してください。",
      userDestinationSelectionError: "対象ユーザーを選択してください！",
      massActionError: "転送中に問題が発生しました",
      markAllAsReadMessage: "既読としてマークされているメッセージ。",
      massCloseTicketsError: "大量サービスを閉じる際に問題が発生しました",
      updateTicketError: "チケットの更新中に問題が発生しました",
      ticketsReloadMessage: "しばらくお待ちください。アクションが完了するとページが再読み込みされます。",
      loadQueuesError: "キューの読み込み中に問題が発生しました",
      loadUsersError: "ユーザーの読み込み中に問題が発生しました",
      selectUserAndQueueError: "保留中のサービスのユーザーと宛先キューを選択してください。",
      transferError: "転送中に問題が発生しました",
      closeMassTicketsError: "大量サービスを閉じる際に問題が発生しました",
      resolveTicketsBatchMessage: "チケットは 10 項目のブロック単位で解決されます。",
      reloadPageMessage: "しばらくお待ちください。アクションが完了するとページが再読み込みされます。",
      markAllAsReadError: "すべてを既読にする際に問題が発生しました",
      viewTypeUser: "ユーザー",
      viewTypeUserSynthetic: "合成ユーザー",
      viewTypeQueue: "列",
      viewTypeQueueSynthetic: "合成糸"
    },
    dashBoard: {
      dataValidation: "期間の開始と終了を同じ日に確認することはできませんのでご了承ください。",
      attendanceValueEvolution: "価値観の進化",
      values: "価値観",
      attendances: "サービス",
      filterGroups: "フィルターグループ",
      filterPrivateChats: "プライベート会話の統計をフィルタリングします。",
      controlPanel: "コントロールパネル",
      attendanceByChannelName: "チャネル別サービス（名称）",
      undefined: "不定",
      attendanceByChannel: "チャネル別サービス（接続）",
      attendanceByQueue: "キューサービス",
      attendanceByReasons: "オンデマンドサービス",
      attendanceByStatus: "ステータス別のサービス",
      attendanceByUser: "ユーザーによるサービス",
      evolutionByChannel: "チャネル別の進化",
      evolutionByValue: "価値による進化",
      attendanceEvolution: "サービスの進化",
      user: "ユーザー",
      pending: "保留中",
      attending: "出席",
      resolved: "完了",
      total: "合計",
      avgRating: "平均評価",
      avgFirstResponse: "初回応答の平均時間",
      avgHandlingTime: "平均サービス時間（AST）",
      hours: "時間",
      minutes: "分",
      scheduleStartDate: "予約日時",
      scheduleEndDate: "予約日時",
      generate: "生成するには",
      noDataHere: "ここにはデータがありません!",
      totalTickets: "総観客数",
      activeTickets: "アクティブ",
      receptiveTickets: "受容的",
      newContacts: "新しい連絡先",
      avgResponseTime: "初回応答の平均時間",
      performanceByTeam: "チームパフォーマンス",
      ticketsByChannel: "チャネル別サービス",
      ticketsByQueue: "キューサービス",
      ticketsByStatus: "ステータス別のサービス",
      ticketsByUser: "ユーザーによるサービス",
      ticketsEvolutionChannels: "チャネル別の進化",
      ticketsEvolutionByPeriod: "サービスの進化",
      notInformed: "通知なし",
      evolutionByPeriod: "サービス"
    },
    confirmation: {
      irreversibleAction: "注意: これは取り返しのつかない操作です。",
      deleteTenant: "本当に会社 {id} を削除しますか?"
    },
    socketInitial: {
      updateWhatsapps: "WhatsAppのアップデートを受信しました",
      deleteWhatsapps: "WhatsAppの削除を受け取りました",
      updateSession: "セッションが更新されました",
      loadingScreen: "接続を同期中です: ",
      readySession: "接続が更新されました。",
      wavoipSession: "Wavoipとの同期接続: ",
      updateImport: "デバイスとアプリケーションを同期しています。",
      refreshImport: "デバイス メッセージを更新しています。",
      changeBattery: "WhatsAppモバイルバッテリーを充電する必要があります。",
      ticketUpdate: "チケットが更新されました。",
      ticketCreate: "新しいチケットが作成されました。",
      chatCreate: "新しいチャットが作成されました。",
      ticketNotification: "新規クライアントが保留中です。",
      messageAck: "メッセージを確認しました。",
      messageDelete: "メッセージは削除されました。",
      messageUpdate: "メッセージが更新されました。",
      contactUpdate: "連絡先が更新されました。",
      privateMsgReceived: "新しいプライベートメッセージを受信しました。",
      unreadPrivateMsgReceived: "未読のプライベートメッセージを受信しました。",
      notificationPrivateMsgReceived: "プライベートメッセージの受信通知。",
      userVerified: "認証済みユーザー。",
      userChatUpdate: "ユーザーステータスが更新されました。",
      userStatusUpdate: "ユーザーステータスが更新されました"
    },
    mainLayout: {
      noTutorials: 'チュートリアルが見つかりません',
      tutoriais: 'チュートリアル',
      checkAllInternalMessages: "すべてを既読にする（プライベートチャット）",
      checkAllInternalMessagesSuccess: "すべてのメッセージが既読になりました（プライベートチャット）",
      checkAllInternalMessagesError: "すべてのメッセージを既読にする際にエラーが発生しました（プライベートチャット）",
      checkAllMessages: "すべてを既読にする（サービス）",
      checkAllMessagesSuccess: "すべてのメッセージが既読になりました（出席）",
      checkAllMessagesError: "すべてのメッセージを既読にする際にエラーが発生しました（サービス）",
      webphone: "SIPウェブフォン",
      cookieWarning: "キャッシュとCookieをクリアします。 「OK」をクリックしてページを再読み込みしてください。",
      cleanCookies: "再起動",
      task: "タスク",
      dashboard: "パネル",
      atendimentos: "サービス",
      contatos: "連絡先",
      disparoMassa: "銃乱射事件",
      grupos: "グループ",
      chat: "チャット",
      kanban: "カンバン",
      tarefas: "タスク",
      perfil: "プロフィール",
      logout: "外出する",
      close: "閉じる",
      send: "送信する",
      cancel: "キャンセル",
      startConversation: "単一の会話を開始する",
      internalMessages: "内部メッセージ",
      tasks: "タスク",
      taskLimit: "制限",
      taskStatus: "状態",
      taskPriority: "優先度",
      taskDate: "締め切り",
      message: "メッセージ",
      number: "番号",
      whatsappId: "WhatsApp ID",
      taskName: "タスク",
      taskPriorityMap: {
        high: "高い",
        medium: "平均",
        low: "低い",
        none: "なし"
      },
      taskStatusMap: {
        delayed: "遅い",
        pending: "保留中",
        finished: "完了"
      },
      user: "ユーザー",
      hello: "こんにちは",
      userOnline: "オンラインユーザー",
      userOffline: "オフラインユーザー",
      newChat: "単一の会話を開始する",
      reopenCall: "Wavoip通話を再開する",
      internalMessage: "内部メッセージ",
      menu: "メニュー",
      notifications: "通知",
      noNewNotifications: "何も新しいことはありません!",
      newMessagesInInternalChat: "内部チャットに新しい未読メッセージがあります。",
      unreadMessagesInInternalChat: "内部チャットに未読メッセージがあります!",
      pendingClientsInQueue: "キュー内の保留中の顧客",
      contact: "接触",
      yes: "はい",
      no: "いいえ",
      attention: "注意！",
      userProfile: "ユーザープロフィール",
      updateUser: "ユーザーの更新",
      acceptTerms: "利用規約に同意する",
      error: "エラー",
      successfullySent: "メッセージは正常に送信されました",
      acceptTermsMessage: "続行するには利用規約に同意してください。",
      invalidTenant: "無効なテナントです。スーパー管理者に電子メールの検証を依頼してください。",
      profile: "プロフィール"
    },
    scriptMainLayout: {
      groupTabAccess: "通話を開くには、サポートの [グループ] タブにアクセスします。",
      tokenUpdateError: "トークンを更新できません。",
      noQueue: "待ち行列なし",
      attention: "注意！！",
      logoutError: "ログアウトできません。",
      messagesLoadError: "内部メッセージの読み込み中にエラーが発生しました。",
      tasksLoadError: "タスクの読み込み中にエラーが発生しました。",
      markAsReadError: "メッセージを既読としてマークするときにエラーが発生しました。",
      deleteMessageError: "メッセージの削除中にエラーが発生しました。",
      fetchMessagesError: "未読メッセージの取得中にエラーが発生しました。",
      contactHasOngoingTicket: "{contact} は継続中のサービスを持っています。",
      adminCanAssign: "このサービスを割り当てることができるのは管理者のみです。",
      openTicketConfirmation: "{contact} には進行中のサービスがあります (サービス: {ticketId} - キュー: {queueId})。サービスを開きますか?",
      callNotification: "新しい着信",
      messageSent: "メッセージを送信した番号: {number}",
      messageSendError: "個別のメッセージの送信中にエラーが発生しました: {error}",
      internalMessagesNotification: "未読メッセージは {count} 件あります。",
      tasksNotification: "保留中のタスクが {count} 件あります。",
      acceptTermsSuccess: "利用規約に同意しました。",
      acceptTermsError: "スーパー管理者に会社の利用規約に同意するよう依頼します。",
      adminContact: "システム管理者に問い合わせてください。",
      betaMenuAccess: "ベータ メニューは許可されたユーザーのみが利用できます。",
      taskStatus: {
        delayed: "🚩 遅い",
        pending: "🔄 保留中",
        finished: "✅ 完了"
      },
      priorityStatus: {
        high: "⚡⚡⚡ 高い",
        medium: "⚡⚡ 平均",
        low: "⚡ダウンロード",
        none: "😉 なし"
      },
      notifications: {
        chatUpdate: "チャットで更新します。",
        newMessage: "{contact} からの新しいメッセージです。",
        messageFrom: "{contactName}からのメッセージ",
        notificationBody: "{メッセージ本文} - {時間}"
      }
    },
    menu: {
      funil: {
        title: "漏斗",
        caption: "機会管理"
      },
      dashboard: {
        title: "パネル",
        caption: ""
      },
      atendimentos: {
        title: "サービス",
        caption: "サービス一覧"
      },
      contatos: {
        title: "連絡先",
        caption: "連絡先リスト"
      },
      disparoMassa: {
        title: "銃乱射事件",
        caption: "一括メッセージの送信"
      },
      grupos: {
        title: "グループ",
        caption: "一括グループ管理"
      },
      chat: {
        title: "チャット",
        caption: "チャット"
      },
      kanban: {
        title: "カンバン",
        caption: "CRM"
      },
      tarefas: {
        title: "タスク",
        caption: "ToDoリスト"
      }
    },
    menuSupervisor: {
      canais: {
        title: "チャンネル",
        caption: "コミュニケーションチャネル"
      },
      relatorios: {
        title: "レポート",
        caption: "一般レポート"
      },
      filas: {
        title: "キュー",
        caption: "キュー登録"
      },
      equipes: {
        title: "チーム",
        caption: "チーム"
      },
      mensagensRapidas: {
        title: "クイックメッセージ",
        caption: "定義済みメッセージ"
      },
      chatbot: {
        title: "チャットボット",
        caption: "サービスロボット"
      },
      agendamentos: {
        title: "予約",
        caption: "スケジュールされたメッセージ"
      },
      aniversarios: {
        title: "誕生日",
        caption: "スケジュールされたメッセージ"
      },
      fechamento: {
        title: "終わりに",
        caption: "閉会のメッセージ"
      },
      etiquetas: {
        title: "タグ",
        caption: "ラベル登録"
      },
      notas: {
        title: "注記",
        caption: "サービスノート"
      },
      protocolos: {
        title: "プロトコル",
        caption: "サービスプロトコル"
      },
      avaliacoes: {
        title: "レビュー",
        caption: "サービス評価"
      },
      horarioAtendimento: {
        title: "営業時間",
        caption: "営業時間"
      },
      campanhas: {
        title: "キャンペーン",
        caption: "キャンペーンの送信"
      }
    },
    menuAdmin: {
      canais: {
        title: "チャンネル",
        caption: "コミュニケーションチャネル"
      },
      painelAtendimentos: {
        title: "サービスパネル",
        caption: "サービスの概要"
      },
      relatorios: {
        title: "レポート",
        caption: "一般レポート"
      },
      usuarios: {
        title: "ユーザー",
        caption: "ユーザー管理者"
      },
      filas: {
        title: "キュー",
        caption: "キュー登録"
      },
      equipes: {
        title: "チーム",
        caption: "チームチャット"
      },
      mensagensRapidas: {
        title: "クイックメッセージ",
        caption: "定義済みメッセージ"
      },
      chatbot: {
        title: "チャットボット",
        caption: "サービスロボット"
      },
      agendamentos: {
        title: "予約",
        caption: "スケジュールされたメッセージ"
      },
      aniversarios: {
        title: "誕生日",
        caption: "スケジュールされたメッセージ"
      },
      fechamento: {
        title: "終わりに",
        caption: "閉会のメッセージ"
      },
      etiquetas: {
        title: "タグ",
        caption: "ラベル登録"
      },
      notas: {
        title: "注記",
        caption: "サービスノート"
      },
      wavoip: {
        title: "ワヴォイプ",
        caption: "着信と発信"
      },
      protocolos: {
        title: "プロトコル",
        caption: "サービスプロトコル"
      },
      avaliacoes: {
        title: "レビュー",
        caption: "サービス評価"
      },
      horarioAtendimento: {
        title: "営業時間",
        caption: "営業時間"
      },
      campanhas: {
        title: "キャンペーン",
        caption: "キャンペーンの送信"
      },
      api: {
        title: "API",
        caption: "外部システム統合"
      },
      configuracoes: {
        title: "設定",
        caption: "一般設定"
      }
    },
    menuSuperAdmin: {
      monitor: {
        title: "モニター",
        caption: "システム監視"
      },
      assinatura: {
        title: "サイン",
        caption: "ライセンスの管理"
      },
      tenants: {
        title: "テナント",
        caption: "テナント"
      },
      usuarios: {
        title: "ユーザー",
        caption: "ユーザー管理者"
      },
      email: {
        title: "Eメール",
        caption: "パスワード回復"
      },
      planos: {
        title: "予定",
        caption: "プランを登録する"
      },
      pagamentos: {
        title: "支払い",
        caption: "支払い詳細"
      },
      canais: {
        title: "チャンネル",
        caption: "コミュニケーションチャネル"
      },
      api: {
        title: "API",
        caption: "スーパー管理者API"
      },
      atualizar: {
        title: "更新するには",
        caption: "システムメンテナンス"
      },
      customizar: {
        title: "カスタマイズ",
        caption: "ロゴと色"
      },
      notificacao: {
        title: "通知",
        caption: "内部メッセージ"
      },
      filasTarefas: {
        title: "キューとタスク",
        caption: "ブルとレディス"
      },
      dadosInternos: {
        title: "内部データ",
        caption: "内部メッセージ"
      },
      terminal: {
        title: "ターミナル",
        caption: "SSHターミナル"
      }
    },
    menuBloqueio: {
      configuracoes: {
        title: "設定",
        caption: "一般設定"
      }
    },
    grupoIndex: {
      tabs: {
        bulkgroups: "グループと参加者",
        bulkgroups2: "グループを操作する",
        bulkuser: "ユーザーを操作する",
        banlist: "禁止番号",
        wordlist: "禁じられた言葉",
        greetings: "挨拶メッセージ",
        farewell: "送別メッセージ"
      },
      banner: {
        stability: "このオプションは、Baileys および Whatsapp-Web.JS で利用できます。一括アクションを使用する場合は、グループの処理時に安定性が向上するため、Whatsapp-Web.JS を使用することをお勧めします。",
        warning: {
          title: "グループ自動化に関するお知らせ",
          blockRisk: "WhatsApp は私の番号をブロックまたは禁止できますか?",
          realRisk: "はい、その可能性は現実であり、真剣に受け止めるべきです。",
          spamTolerance: "WhatsApp はスパムに対して一切の寛容をしません。",
          monitoring: "厳格なルールを採用し、メッセージの送信と大量アクションの実行を厳格に監視します。",
          attention: "注意: 受信者の 2% があなたの番号を報告したり、メッセージをスパムとしてマークしたりした場合、あなたの番号はブロック/禁止されます。"
        }
      },
      dialog: {
        confirmButton: "続く",
        cancelButton: "外出する"
      },
      notifications: {
        colorsLoadError: "色の読み込み中にエラーが発生しました。",
        noStoredColors: "localStorage に色が保存されていません。"
      }
    },
    grupoGeralBanlist: {
      table: {
        columns: {
          id: "#",
          number: "番号",
          userId: "ユーザー",
          groupId: "グループ",
          createdAt: "日付",
          actions: "アクション"
        },
        title: "禁止事項"
      },
      placeholders: {
        search: "位置特定"
      },
      buttons: {
        add: "追加するには",
        delete: "消去"
      },
      dialogs: {
        deleteSingle: "本当に禁止「{banId}」を削除しますか?",
        deleteAll: "すべての {banCount} 件の禁止レコードを本当に削除しますか?"
      },
      notifications: {
        deleteSuccess: "{banId} の禁止が削除されました!",
        deleteAllSuccess: "すべての禁止記録が削除されました。",
        groupNameError: "{groupId} のグループ名の取得中にエラーが発生しました。"
      }
    },
    grupoGeralDespedida: {
      table: {
        columns: {
          id: "#",
          message: "メッセージ",
          userId: "ユーザー",
          groupId: "グループ",
          createdAt: "日付",
          actions: "アクション"
        },
        title: "別れ"
      },
      placeholders: {
        search: "位置特定"
      },
      buttons: {
        add: "追加するには",
        delete: "消去"
      },
      dialogs: {
        deleteSingle: "本当に「{despedidaId}」という送別メッセージを削除しますか?",
        deleteAll: "Despedida の {despedidaCount} 件のレコードをすべて削除してもよろしいですか?"
      },
      notifications: {
        deleteSuccess: "さようなら {despedidaId} が削除されました!",
        deleteAllSuccess: "全てのFarewellレコードが削除されました！",
        groupNameError: "{groupId} のグループ名の取得中にエラーが発生しました。"
      }
    },
    grupoGeralSaudacao: {
      table: {
        columns: {
          id: "#",
          message: "メッセージ",
          userId: "ユーザー",
          groupId: "グループ",
          createdAt: "日付",
          actions: "アクション"
        },
        title: "ご挨拶"
      },
      placeholders: {
        search: "位置特定"
      },
      buttons: {
        add: "追加するには",
        delete: "消去"
      },
      dialogs: {
        deleteSingle: "本当にグリーティング「{greetingId}」を削除しますか?",
        deleteAll: "{saudacaoCount} 件の敬称レコードをすべて削除してもよろしいですか?"
      },
      notifications: {
        deleteSuccess: "挨拶 {saudacaoId} が削除されました。",
        deleteAllSuccess: "すべてのグリーティングレコードが削除されました。",
        groupNameError: "{groupId} のグループ名の取得中にエラーが発生しました。"
      }
    },
    grupoGeralWordlist: {
      table: {
        columns: {
          id: "#",
          word: "言葉",
          userId: "ユーザー",
          groupId: "グループ",
          createdAt: "日付",
          actions: "アクション"
        },
        title: "禁じられた言葉"
      },
      placeholders: {
        search: "位置特定"
      },
      buttons: {
        add: "追加するには",
        delete: "消去",
        activateWordWatch: "ワードウォッチをオンにする"
      },
      dialogs: {
        deleteSingle: "本当に「{wordId}」という単語を削除しますか?",
        deleteAll: "{wordCount} 個の Word レコードをすべて削除してもよろしいですか?"
      },
      notifications: {
        deleteSuccess: "単語 {wordId} が削除されました。",
        deleteAllSuccess: "すべての Word レコードが削除されました。",
        groupNameError: "{groupId} のグループ名の取得中にエラーが発生しました。"
      }
    },
    grupoGeralModalDespedida: {
      dialog: {
        titleCreate: "別れを創る",
        titleEdit: "編集 別れ"
      },
      form: {
        message: "送別メッセージ",
        whatsappId: "WhatsApp ID",
        group: "グループ"
      },
      notifications: {
        createSuccess: "さようならが作成されました！",
        editSuccess: "編集してお別れします！",
        errorFetchingGroups: "グループの一覧表示中にエラーが発生しました。",
        errorSaving: "別れの保存中にエラーが発生しました。"
      }
    },
    grupoGeralModalBan: {
      dialog: {
        titleCreate: "禁止を作成",
        titleEdit: "編集禁止"
      },
      form: {
        number: "禁止番号",
        whatsappId: "WhatsApp ID",
        group: "グループ"
      },
      notifications: {
        createSuccess: "禁止を作成しました！",
        editSuccess: "編集済みを禁止しました！",
        errorFetchingGroups: "グループの一覧表示中にエラーが発生しました。",
        errorSaving: "禁止の保存中にエラーが発生しました。"
      }
    },
    grupoGeralModalSaudacao: {
      dialog: {
        titleCreate: "挨拶文を作成",
        titleEdit: "挨拶文を編集"
      },
      form: {
        message: "挨拶メッセージ",
        whatsappId: "WhatsApp ID",
        group: "グループ"
      },
      notifications: {
        createSuccess: "挨拶が作成されました!",
        editSuccess: "挨拶を編集しました！",
        errorFetchingGroups: "グループの一覧表示中にエラーが発生しました。",
        errorSaving: "挨拶を保存中にエラーが発生しました。"
      }
    },
    grupoGeralModalWordlist: {
      dialog: {
        titleCreate: "単語を作成",
        titleEdit: "単語を編集"
      },
      form: {
        word: "単語（小文字）",
        whatsappId: "WhatsApp ID",
        group: "グループ"
      },
      notifications: {
        createSuccess: "単語が作成されました!",
        editSuccess: "単語を編集しました!",
        errorFetchingGroups: "グループの一覧表示中にエラーが発生しました。",
        errorSaving: "単語の保存中にエラーが発生しました。"
      }
    },
    grupoGeralModalWordlistGrupo: {
      dialog: {
        title: "ワードウォッチをオンにする"
      },
      form: {
        connection: "繋がり",
        toggleLabel: "オン/オフ"
      },
      notifications: {
        selectConnection: "接続を選択してください。",
        updateSuccess: "WhatsApp {connection} が正常に更新されました。",
        updateError: "WhatsAppの更新中にエラーが発生しました。詳細についてはログを確認してください。"
      }
    },
    grupoMassa1: {
      title: "グループジェネレーター",
      sections: {
        createMassGroups: "一括でグループを作成する",
        listParticipants: "参加者リスト"
      },
      form: {
        connection: "繋がり",
        groups: "グループ",
        groupId: "IDグループ",
        participants: "参加者"
      },
      notifications: {
        selectConnection: "接続を選択してください。",
        selectGroups: "1 つ以上のグループを選択してください。",
        fieldsReset: "フィールドがリセットされ、このページが更新されます。",
        loadingParticipants: "お待ちください。グループ参加者全員を読み込んでいます..."
      },
      actions: {
        listGroupIds: "グループIDの一覧",
        listParticipants: "参加者リスト",
        exportToXLS: "XLSにエクスポート",
        clear: "掃除する"
      }
    },
    grupoMassa2: {
      title: "グループを操作する",
      form: {
        connection: "繋がり",
        groups: "グループ",
        changeTitle: "タイトルを変更",
        newTitle: "新しいタイトル",
        changeDescription: "変更の説明",
        newDescription: "新しい説明",
        changeImageUrl: "画像の変更（URL）",
        newImageUrl: "新しい画像",
        changeImageFile: "画像の変更（アップロード）",
        uploadImage: "画像アップロード",
        changePermission: "権限の変更",
        adminOnly: "管理者のみがメッセージを送信できます"
      },
      actions: {
        modify: "変更する",
        clear: "掃除する"
      },
      notifications: {
        selectConnection: "接続を選択してください。",
        selectGroups: "1 つ以上のグループを選択してください。",
        fillTitle: "新しいタイトルをオプションに入力してください。",
        fillDescription: "オプションに新しい説明を入力してください。",
        fillImageUrl: "新しい画像の URL をオプションに入力してください。",
        uploadFile: "新しいファイルをアップロードしてください。"
      },
      loading: {
        modifyingGroups: "グループデータを変更しています。お待ちください..."
      }
    },
    grupoMassaUsuarios: {
      title: "ユーザーを操作する",
      actions: {
        execute: "実行するには",
        clear: "フィールドをクリア",
        reload: "ページを再読み込み"
      },
      form: {
        connection: "繋がり",
        groups: "グループ",
        promoteAdmins: "管理者の昇格",
        demoteAdmins: "管理者の降格",
        addUsers: "ユーザーを追加する",
        removeUsers: "ユーザーを削除",
        importContacts: "連絡先をインポート",
        numbersInput: "数字（カンマ区切り）",
        csvImport: "CSVから数値をインポートする",
        selectContacts: "連絡先を選択",
        numbersCommaSeparated: "数字（カンマ区切り）",
        importCSV: "CSVをインポート"
      },
      notifications: {
        selectConnection: "接続を選択してください。",
        selectGroups: "1 つ以上のグループを選択してください。",
        fillContacts: "連絡先を選択または入力してください。",
        clearFields: "フィールドがリセットされ、このページが更新されます。"
      },
      loading: {
        fetchingContacts: "お待ちください。すべてのシステム連絡先を読み込んでいます...",
        executingActions: "しばらくお待ちください。操作を実行しています..."
      }
    },
    grupoMassaModalCriarGrupo: {
      form: {
        createGroups: "グループを作成する",
        connection: "繋がり",
        groupName: "グループ名",
        participantNumber: "参加者数",
        groupQuantity: "グループ数",
        importContacts: "連絡先の設定 / 連絡先の選択",
        selectContact: "連絡先を選択"
      },
      notifications: {
        selectConnection: "接続を選択してください。",
        fillGroupName: "グループ名をフィールドに入力してください。",
        fillParticipant: "新しく作成されたグループに追加する連絡先をフィールドに入力してください。",
        selectContact: "新しく作成されたグループに追加する連絡先を選択してください。",
        fillQuantity: "作成されたグループの数をフィールドに入力してください。"
      },
      loading: {
        fetchingContacts: "しばらくお待ちください。連絡先を読み込んでいます...",
        creatingGroups: "グループを作成しています。お待ちください..."
      }
    },
    massaGeral: {
      tabs: {
        template: "大量メール送信テンプレート",
        templateVariable: "一括メールテンプレート + 変数",
        text: "銃乱射事件",
        textVariable: "大量発射＋可変",
        sms: "SMS一括送信"
      },
      dialog: {
        title: "銃乱射事件警報",
        description: {
          importantNotice: {
            title: "WhatsApp は私の番号をブロックまたは禁止できますか?",
            content: "はい、その可能性は現実であり、真剣に受け止めるべきです。"
          },
          additionalInfo: {
            title: "WhatsApp はスパムに対して一切の寛容をしません。",
            content: "厳格なルールがあり、大量メッセージングを厳重に監視しています。"
          },
          alert: {
            title: "注意",
            content: "受信者の 2% があなたの番号を報告したり、メッセージをスパムとしてマークしたりした場合、<b>あなたの番号はブロック/禁止されます。</b>"
          }
        },
        actions: {
          exit: "外出する",
          continue: "続く"
        }
      }
    },
    massaSMS: {
      form: {
        selectService: "サービスを選択",
        minSeconds: "最小（秒）",
        maxSeconds: "最大（秒）",
        contacts: "連絡先",
        selectContacts: "連絡先を選択",
        numbersCommaSeparated: "数字（カンマ区切り）",
        importCSV: "CSVから数値をインポートする",
        message: "メッセージ"
      },
      notifications: {
        selectService: "サービスを選択してください。",
        validMinMax: "最小値と最大値に有効な数値を入力してください。",
        enterNumbersMessage: "数字とメッセージを入力してください。",
        successComtele: "Comtele 経由の一括送信が正常に開始されました。",
        successConecta: "ConectaStartup による一括送信が正常に開始されました。",
        errorSending: "メッセージの送信中にエラーが発生しました: {error}",
        fieldsCleared: "きれいな畑。"
      }
    },
    massaTexto: {
      form: {
        bulkSend: "大量郵送",
        availableFunctions: "この機能はBaileysとWhatsapp-Web.JSで利用可能です。",
        availableFunctionsWaba: "この機能はWABAで利用可能です",
        selectConnection: "WhatsApp ID",
        minSeconds: "最小（秒）",
        maxSeconds: "最大（秒）",
        contacts: "連絡先",
        groups: "グループ",
        tags: "タグ",
        kanban: "カンバン",
        selectTag: "ラベルを選択",
        selectKanban: "カンバンを選択",
        selectContacts: "連絡先を選択",
        numbersCommaSeparated: "数字（カンマ区切り）",
        importCSV: "CSVから数値をインポートする",
        includeText: "テキストを含める",
        message: "メッセージ",
        includeMedia: "メディアを含める（URL）",
        mediaUrl: "メディアURL",
        mediaDescription: "メディアの説明",
        includeRecordedAudio: "録音した音声を含める",
        audioUrl: "オーディオ URL (.ogg)",
        includeFile: "ファイルを含める（アップロード）",
        fileDescription: "ファイルの説明",
        recordedAudio: "録音された音声",
        send: "送信する",
        clear: "フィールドをクリア",
        fetchingContacts: "お待ちください。すべてのシステム連絡先を読み込んでいます..."
      },
      notifications: {
        selectConnection: "接続を選択してください。",
        enterValidNumbers: "最小値と最大値に有効な数値を入力してください。",
        chooseSendOption: "配送オプションを 1 つ以上選択してください。",
        enterMessage: "送信するメッセージを入力してください。",
        enterMediaDetails: "アップロードするファイルのURLと説明を入力してください。",
        enterAudioDetails: "音声ファイルのURLを入力してください。",
        uploadFile: "ファイルをアップロードし、送信される説明を入力してください。",
        uploadingMessages: "しばらくお待ちください。メッセージを読み込んでいます。",
        messagesSent: "メッセージを送信しています。",
        errorSendingMessages: "メッセージの送信中にエラーが発生しました。",
        errorFetchingTags: "タグの取得中にエラーが発生しました。",
        errorFetchingKanbans: "カンバンの取得中にエラーが発生しました。",
        errorFilteringContactsByTag: "ラベルによる連絡先のフィルタリング中にエラーが発生しました。",
        errorFilteringContactsByKanban: "カンバンによる連絡先のフィルタリング中にエラーが発生しました。",
        destiny: "目的地の番号を入力してください"
      }
    },
    massaTextoVariavel: {
      form: {
        availableFunctions: "BaileysとWhatsapp-Web.JSで利用可能な機能",
        minSeconds: "最小（秒）",
        maxSeconds: "最大（秒）",
        includeText: "テキストを含める",
        includeMedia: "メディアを含める（URL）",
        mediaUrl: "メディアURL",
        mediaDescription: "メディアの説明",
        includeRecordedAudio: "録音した音声を含める",
        audioUrl: "オーディオ URL (.ogg)",
        includeFile: "ファイルを含める（アップロード）",
        recordedAudio: "録音された音声",
        send: "送信する",
        clear: "掃除する",
        dataInputLabel: "数値、変数1、変数2、変数3...",
        instructions: "メディア メッセージ/説明を入力し、変数を二重中括弧で囲んで使用します。",
        example: "例: こんにちは、{{var1}}!あなたのステータスは {{var2}} で、年齢は {{var3}} です..."
      },
      notifications: {
        enterValidNumbers: "最小値と最大値に有効な数値を入力してください。",
        destiny: "目的地の番号を入力してください。",
        chooseSendOption: "配送オプションを 1 つ以上選択してください。",
        enterMessage: "送信するメッセージを入力してください。",
        enterMediaDetails: "アップロードするファイルのURLと説明を入力してください。",
        enterAudioDetails: "アップロードするファイルのURLを入力してください。",
        uploadFile: "ファイルをアップロードし、送信される説明を入力してください。",
        uploadingMessages: "しばらくお待ちください。メッセージを読み込んでいます。",
        messagesSent: "メッセージを送信しています。"
      }
    },
    massaTemplate: {
      title: "大量郵送",
      form: {
        selectTemplate: "テンプレートを選択",
        selectTag: "ラベルを選択",
        fetchingContacts: "しばらくお待ちください。連絡先を読み込んでいます...",
        numbersCommaSeparated: "カンマで区切られた数字",
        importCSV: "CSVをインポート",
        minSeconds: "最小（秒）",
        maxSeconds: "最大（秒）",
        contacts: "連絡先",
        selectConnection: "接続を選択",
        errorFetchingTags: "ラベルの読み込みエラー",
        chooseTemplate: "テンプレートを選択",
        headerFormat: "ヘッダー形式: {format}",
        variableNumber: "価値"
      },
      notifications: {
        chooseMinTime: "最小時間を選択してください。",
        chooseMaxTime: "最小時間よりも長い最大時間を選択してください。",
        chooseConnection: "接続を選択してください。",
        chooseContact: "連絡先を選択してください。",
        messagesSent: "送信されたテンプレート: {sent} / {total}。",
        errorSendingTemplate: "テンプレートの送信中にエラーが発生しました。",
        uploadingMessages: "しばらくお待ちください。メッセージを送信しています... 送信が完了するまでこのページを閉じないでください。",
        uploadingTemplate: "お待ちください。テンプレートを読み込んでいます...",
        errorFetchingTags: "タグの取得中にエラーが発生しました。"
      },
      table: {
        variable: "変数",
        value: "価値"
      }
    },
    massaTemplateVariavel: {
      title: "変数を使用した一括メール送信",
      form: {
        availableFunctions: "この機能は公式API（WABA）で利用可能です",
        chooseTemplate: "テンプレートを選択",
        minSeconds: "最小（秒）",
        maxSeconds: "最大（秒）",
        numberFormat: "数値（形式：数値、変数1、変数2）",
        fetchingTemplates: "テンプレートを読み込んでいます..."
      },
      notifications: {
        messagesSent: "送信されたテンプレート: {sent} / {total}。",
        uploadingMessages: "しばらくお待ちください。メッセージを送信しています...",
        chooseConnection: "接続を選択してください。",
        chooseTemplate: "テンプレートを選択してください。",
        completeFields: "必須項目をすべて入力してください。",
        sendingCompleted: "提出が完了しました。",
        errorFetchingTemplates: "テンプレートの読み込み中にエラーが発生しました。 API 接続を確認してください。"
      },
      variables: {
        templateVariables: "テンプレート変数",
        expectedFormat: "各行の想定される形式: 数値、{変数}"
      }
    },
    sessao: {
      compactView: "コンパクトビュー",
      normalView: "ノーマルビュー",
      page: "ページ",
      title: "コミュニケーションチャネル",
      addChannel: "チャンネルを追加",
      defaultConnection: "標準接続",
      editChannel: "チャンネルを編集",
      revalidateWebhook: "Webhookの再検証",
      revalidateConnection: "接続の再検証",
      chatbot: "チャットボット",
      queue: "列",
      user: "ユーザー",
      qrCode: "QRコード",
      connect: "接続する",
      edit: "編集",
      newQrCode: "新しいQRコード",
      connecting: "接続中",
      disconnect: "切断",
      deleteConnection: "接続を削除",
      setAsDefault: "デフォルトとして設定",
      closeOpenTickets: "開いているサービスをすべて閉じる",
      closePendingTickets: "保留中の通話をすべて閉じる",
      syncMessagesUpdate: "メッセージの同期時間を更新",
      syncMessages: "メッセージを同期する",
      syncPrompt: "注意！！本当に同期しますか? ",
      syncMessagesPrompt: "インポートできるメッセージの制限",
      syncWarningPrompt: "チャットリストのサイズによっては、このプロセスに数分かかる場合があります。",
      syncMessagesHint: "正の数のみが許可されます",
      noQueueTooltip: "キューは、サービスに手動またはチャットボットによって定義されたキューがまだない場合にのみ割り当てられます。",
      noUserTooltip: "ユーザーが割り当てられるのは、サービスに担当者が手動またはチャットボットによってまだ定義されていない場合のみです。",
      processStarted: "プロセスが開始されました。",
      closingOpenTickets: "空いている予定を閉じます。",
      closingPendingTickets: "保留中のサービスを終了します。",
      syncingMessages: "しばらくお待ちください。システムはユーザーごとに {limit} 件のメッセージをインポートします。",
      syncError: "メッセージを同期中にエラーが発生しました。",
      invalidValue: "ユーザーが入力した値が無効であるか、指定されていません。",
      actionError: "アクションを実行しようとしたときにエラーが発生しました。",
      actionSuccess: "アクションは正常に実行されました。",
      noPageConfigured: "ページが設定されていません。",
      selectChatbot: "チャットボットを選択",
      selectQueue: "キューを選択",
      selectUser: "ユーザーを選択",
      defaultTooltip: "この接続をデフォルトとして設定します。",
      deleteTooltip: "この接続を完全に削除します。",
      syncTooltip: "古いメッセージを同期します。",
      actionWarningDelete: "注意！この接続を本当に削除しますか?",
      disconnectWarning: "注意！このセッションを切断してもよろしいですか?",
      defaultSet: "接続がデフォルトに正常に設定されました。",
      closeOpenTicketsPrompt: "注意！！このチャネルからのオープンコールをすべて閉じてもよろしいですか?",
      closePendingTicketsPrompt: "注意！！このチャネルからの保留中の通話をすべて閉じてもよろしいですか?",
      disconnectPrompt: "注意！！本当に切断しますか?",
      deleteChannelPrompt: "注意！！本当に削除しますか?",
      deleteChannelMessage: "このチャネルで開いているチャットは閉じられ、サポート パネルで確認できますが、アクセスできなくなります。",
      tokenRequiredTelegram: "Telegramのトークンを通知する必要があります。",
      qrCodeGenerated: "QR コードが正常に生成されました。",
      errorGeneratingQrCode: "QR コードの生成中にエラーが発生しました。",
      whatsappSaveError: "WhatsApp番号の保存中にエラーが発生しました。",
      whatsappSaved: "接続が正常に追加されました。"
    },
    sessaoItemStatus: {
      waitingQrCode: "QRコードの読み取りを待っています",
      clickQrCodeButton: "「QRコード」ボタンをクリックし、携帯電話でQRコードを読み取ってセッションを開始します。",
      disconnectedError: "このチャネルの通信を開始できませんでした。",
      whatsappDisconnected: "携帯電話がインターネットに接続されていることを確認してもう一度試すか、新しい QR コードをリクエストしてください。",
      wabaDisconnected: "もう一度接続してみてください。エラーが解決しない場合は、トークンが正しいことを確認してください。",
      telegramDisconnected: "もう一度接続してみてください。エラーが解決しない場合は、トークンが正しいことを確認してください。",
      instagramDisconnected: "もう一度接続してみてください。エラーが解決しない場合は、資格情報が正しいことを確認してください。",
      connectionEstablished: "接続が確立されました",
      noDataLoading: "データを読み込んでいます...",
      lostConnection: "携帯電話の接続が失われました",
      checkPhoneConnection: "携帯電話がインターネットに接続され、WhatsApp が開いていることを確認するか、「切断」ボタンをクリックして新しい QR コードを取得してください。",
      establishingConnection: "接続を確立しています。",
      mightTakeTime: "しばらく時間がかかるかもしれません...",
      lastUpdate: "最終更新日"
    },
    sessaoModalQrcode: {
      title: "QRコードをスキャンしてセッションを開始してください",
      pairingCode: "ペアリングコード: {code}",
      waitingQrCode: "QRコードを待っています",
      openQrCodeInNewTab: "QRコードを新しいタブで開く",
      qrCodeIssue: "読み取りに問題がある場合は、新しい QR コードをリクエストしてください。",
      newQrCode: "新しいQRコード"
    },
    sessaoModalWhatsapp: {
      transferringChannels: "通話を転送しています...",
      checkErrors: "おっと！エラーを確認してください...",
      whatsappSaved: "繋がり ",
      sucess: " 成功しました！",
      edited: "編集済み",
      created: "作成された",
      variables: "変数",
      attentionEvo: "Evolution チャネルを作成すると、名前を編集できなくなります。スペースや特殊文字は自動的に削除されるため、使用しないでください。",
      title: "チャンネルの追加または編集",
      editChannel: "チャンネルの追加または編集",
      createChannel: "チャンネルの追加または編集",
      type: "タイプ",
      tokenTelegram: "テレグラムトークン",
      pairingCode: "ペアリングコード",
      exactNumber: "正確なWhatsAppアカウント番号",
      informationTab: "情報",
      recommendationsTab: "推奨事項",
      wppWarning: {
        0: "WhatsApp をシステムに接続する前に、WhatsApp Web への接続を削除してください。",
        1: "スマートフォンによって異なります",
        2: "定期的な再接続が必要です。",
        3: "完璧な操作のためには、携帯電話を同期し、常にオンにしてインターネットに接続し、スクリーン セーバーを無効にして、WhatsApp アプリを開いたままにしておきます。",
        4: "携帯電話の不要な会話や古い会話をアーカイブする",
        5: "Chrome ブラウザと Windows オペレーティング システムの使用をお勧めします。",
        6: "プラットフォーム上で同期された番号で別のブラウザの WhatsApp Web を開かないでください。このような事態が発生すると、操作に影響が出る可能性があります。",
        7: "非公式サービス",
        8: "定期的な再接続が必要",
        9: "ブラジルとあなたの州にあるVPSを使用することをお勧めします",
        10: "Chrome ブラウザと Windows オペレーティング システムの使用をお勧めします。",
        11: "メッセージの損失や受信などの同期の問題が発生する可能性があります"
      },
      wabaAdvantages: {
        0: "接続安定性の保証",
        1: "禁止されるリスクはありません",
        2: "アカウント盗難に対するセキュリティ",
        3: "ボタンの使用を許可する",
        4: "テンプレートの使用を許可する"
      },
      typeMessage: "メッセージを入力してください",
      save: "保存",
      user: "ユーザー",
      numberId: "電話番号識別",
      bmId: "WhatsApp Businessアカウントの識別",
      apiVersion: "メタAPIバージョン",
      tokenWaba: "Metaビジネスマネージャートークン",
      igData: "Instagramアカウントの詳細",
      transferChannel: "転送チャネル",
      selectNewChannel: "通話を転送するには新しいチャネルを選択してください",
      newChannel: "新しいチャンネル",
      confirm: "確認する",
      attention: "注意",
      cancel: "キャンセル",
      timeSelection: "時間を選択",
      birthdayDateMessage: "誕生日メッセージ",
      selectHub: "ハブを選択",
      importMessage: "デバイスからメッセージをインポートする",
      importMessageCaption: "このオプションを有効にすると、デバイスからのメッセージがシステムにインポートされます。",
      importGroupMessage: "グループメッセージをインポート",
      dateHourSync: "インポート開始日時",
      queueImport: "メッセージをインポートするキュー",
      qrCodeWarning1: "このイベントは QRCode を読み取るときにのみ機能します。",
      qrCodeWarning2: "インポート中は、内部チャットボットやその他のインタラクションをオフにし、稼働時間をオープンにしておきます。システムに入るすべてのメッセージは、これらの設定がアクティブであればそれらとやり取りするからです。",
      ok: "わかりました",
      dateHourEndSync: "インポート終了日時",
      finalizeTicket: "インポート後のチケットのクローズ",
      chatGptConfig: {
        model: "ChatGPTテンプレート",
        title: "ChatGPT設定",
        apiKey: "ChatGPT APIキー",
        organizationKey: "ChatGPT組織キー",
        stopWord: "ChatGPTをオフにする言葉",
        prompt: "オプション1：ChatGPTプロンプト",
        resetHistory: "ChatGPT履歴を復元する",
        assistantOption: "オプション2：ChatGPTアシスタント",
        assistantId: "アシスタントIDを入力してください",
        resetPrompt: "プロンプトを変更した後、以下のボタンをクリックして ChatGPT 履歴を復元する必要があります。",
        removeAssistant: "削除ウィザード",
        voiceModel: "音声モデル（アロイ、エコー、フェイブル、オニキス、ノヴァ、シマー）",
        chatgptVoice: "音声応答を有効にする（ChatGPT Voice）"
      },
      lmConfig: {
        title: "LM Studioの設定",
        url: "LMスタジオURL",
        model: "LLMモデル",
        stopWord: "LM Studioをオフにする言葉",
        prompt: "LLMのプロンプト"
      },
      geminiConfig: {
        title: "ジェミニ設定",
        url: "ジェミニAPIキー",
        model: "ジェミニモデル",
        stopWord: "ジェミニをオフにする言葉",
        prompt: "ジェミニのプロンプト"
      },
      qwenConfig: {
        title: "Qwen設定",
        url: "Qwen APIキー",
        model: "Qwenモデル",
        stopWord: "Qwenをオフにする言葉",
        prompt: "Qwenのプロンプト"
      },
      claudeConfig: {
        title: "クロードの設定",
        url: "クロードのAPIキー",
        model: "クロードのモデル",
        stopWord: "クロードを止める言葉",
        prompt: "クロードへのプロンプト"
      },
      deepseekConfig: {
        title: "ディープシーク設定",
        url: "Deepseek APIキー",
        model: "Deepseekモデル",
        stopWord: "Deepseekをオフにする言葉",
        prompt: "Deepseekのプロンプト"
      },
      grokConfig: {
        title: "Grok設定",
        url: "Grok APIキー",
        model: "Grokモデル",
        stopWord: "Grokをオフにする言葉",
        prompt: "Grokのプロンプト"
      },
      ollamaConfig: {
        title: "オラマ設定",
        url: "オラマ URL",
        model: "LLMモデル",
        stopWord: "オラマをオフにする言葉",
        prompt: "LLMのプロンプト"
      },
      proxyConfig: {
        useProxy: "プロキシを使用する",
        proxyUrl: "プロキシURL",
        proxyUser: "プロキシユーザー",
        proxyPass: "プロキシパスワード"
      },
      enable: {
        webPush: "Webプッシュを有効にする（ベータ版）",
        webPush2: "このオプションを有効にすると、システムはアプリケーションに通知を送信します",
        autoEvaluation: "自動評価を有効にする",
        autoEvaluation2: "このオプションを有効にすると、各チケットを解決するときにサービス評価が自動的に送信されます。",
        transcribeAudio: "音声文字変換を有効にする",
        transcribeAudio2: "このオプションを有効にすると、受信した音声が文字起こしされます。",
        transcribeAudio5: "JSON構成",
        transcribeAudio4: "Google Speech-To-Text の設定を JSON 形式で入力します。",
        transcribeAudio3: "オーディオトランスクリプション設定 (JSON)",
        autoDistribution: "自動配布を有効にする",
        autoDistribution2: "このオプションを有効にすると、新しいチケットがシステムの担当者間で均等に分配されます。",
        destroyMessage: "メッセージの破棄を有効にする",
        destroyMessage2: "このオプションを有効にすると、削除されたメッセージはシステムから破棄されます。",
        birthdayMessage: "誕生日の人にメッセージを送信できるようにする",
        birthdayMessage2: "連絡先の誕生日にこのオプションを有効にすると、以下のフィールドで定義されたメッセージが送信されます。",
        birthdayMessage3: "誕生日メッセージ",
        birthdayMessage4: "メッセージ",
        birthdayMessage5: "ファイル（チャンネル作成後にファイルをアップロードしてください）",
        birthdayMessage6: "ファイルを選択",
        birthdayMessage7: "時間: システムは分を考慮しません (完全な時刻を入力してください - 例: 12:00):",
        birthdayMessage8: "時間を選択してください",
        externalIntegration: "外部統合の自動シャットダウンを有効にする",
        externalIntegration2: "このオプションを有効にすると、サービスを開いたときに、ChatGPT、Typebot、Dify、N8N、DialogFlow のインタラクションがオフになります。",
        waitProcessExternalInteraction: "外部統合（Typebot、ChatGPTなど）によるメッセージ処理の待機を有効にする",
        waitProcessExternalInteraction2: "サポートで複数のメッセージを受信した場合、システムは最初のメッセージに返信した後にのみ新しいメッセージを処理します。その間に受信されたメッセージは外部統合とやり取りしません。"
      },
      farewell: "別れ",
      farewellMessage: "サービス終了のメッセージ",
      automaticClosure: "自動クローズのキーワード",
      automaticClosure2: "これは、受信されるとチケットが自動的に閉じられるキーワードです。",
      wavoipWarn: "複数のトークンを接続するには、キーをコンマで区切って入力します (token1,token2...)",
      whatsappTypes: {
        waba: "WhatsApp公式（WABA）",
        baileys: "WhatsApp ベイリーズ (QRコード)",
        whatsapp: "WhatsApp WebJs（QRコード）",
        meow: "WhatsApp Meow（QRコード - ベータ版）",
        evo: "WhatsApp Evolution (QRCode - ベータ版)",
        telegram: "電報",
        hub: "ハブ通知"
      },
      conectLimit: "接続制限に達しました",
      saveError: "チャンネルの保存中にエラーが発生しました。もう一度お試しください。",
      wabaError: "おっと！ WABA データが正しくありません。BM 内の APP 識別子、トークン、および権限が正しいかどうかを確認してください...",
      integrationUrlCopied: "統合 URL をコピーしました。",
      attentionMessage: "本当にすべてのサービスを新しいチャネルに転送しますか?この操作は元に戻せません。",
      noChannelSelected: "新しいチャンネルを選択してください!",
      newChannelSuccess: "チャンネルの転送に成功しました!",
      connectionError: "チャネルの転送中にエラーが発生しました。もう一度お試しください。",
      autoDistributeInfo: "利用可能なエージェント間でチケットを自動的に配布します。",
      transcribeAudioInfo: "受信した音声をテキストに自動転記します。",
      birthdayMessageInfo: "連絡先に誕生日メッセージを自動的に送信するための設定。",
      farewellInfo: "サービスを閉じるときに自動的に送信されるメッセージ。",
      confirmChannelTransfer: "このチャネルに通話を転送してもよろしいですか?",
      importMessagesInfo: "デバイスからシステムにメッセージをインポートします。",
      importGroupsInfo: "インポート時にグループ メッセージを含めます。",
      externalIntegrationDisableInfo: "通話を開始するときに外部統合を自動的に無効にします。",
      dialogflowConfig: {
        projectId: "Dialogflow プロジェクト ID",
        language: "言語",
        jsonFile: "JSON 構成ファイル",
        jsonContent: "JSONファイルの内容"
      },
      wavoip: {
        title: "Wavoip設定",
        token: "Wavoipトークン",
        info: "複数のアカウントの場合は、コンマで区切られたトークンを追加します。"
      },
      hubConfig: {
        title: "ハブ設定",
        selectHub: "ハブを選択",
        hubIntegration: "NotificaMeハブの設定"
      },
      n8nConfig: {
        title: "N8N設定",
        url: "N8N URL",
        instructions: "このセクションでは、N8N との統合フローを構成します。"
      },
      dialogConfig: {
        title: "Dialogflow設定",
        key: "Dialogflow APIキー",
        url: "ダイアログフロー URL",
        name: "Dialogflowのボット名",
        restartWord: "Dialogflowを再起動する",
        stopWord: "Dialogflowをオフにする",
        jsonContent: "JSONファイルの内容",
        jsonFile: "JSONファイル名",
        lang: "言語",
        projectId: "プロジェクトID",
        buttonWarning: "このオプションを有効にすると、Dialogflow オプションにボタンが送信され、それ以外の場合はリストが送信されます。"
      },
      typeConfig: {
        title: "タイプボットの設定",
        key: "タイプボット API キー",
        url: "タイプボットURL",
        name: "Typebotのボット名",
        restartWord: "Typebotを再起動するための単語",
        stopWord: "タイプボットをオフにする言葉",
        type: "構成タイプ",
        unknowMessage: "無効な応答のメッセージ",
        buttonChoose: "ボタン選択のメッセージ",
        buttons: "有効化ボタン",
        buttonWarning: "このオプションを有効にすると、ボタンが Typebot オプションに送信され、それ以外の場合はリストが送信されます。"
      },
      difyConfig: {
        title: "Dify設定",
        key: "Dify APIキー",
        url: "URLを分割する",
        restartWord: "Difyを再起動するための単語",
        stopWord: "Difyをオフにする言葉",
        type: "構成タイプ",
        typeOptions: {
          agent: "エージェント",
          textGenerator: "テキストジェネレーター",
          chatBot: "チャットボット",
          workflow: "流れ"
        }
      },
      additionalSettings: {
        title: "非公式サービスのための追加レイヤー",
        proxy: {
          useProxy: "プロキシを使用する",
          proxyUrl: "プロキシ URL (http://177.69.214.155:53281)",
          proxyUser: "プロキシユーザー",
          proxyPass: "プロキシパスワード"
        }
      },
      waiting: "しばらくお待ちください。チャンネルを作成しています...",
      errors: {
        invalidJson: "入力された JSON 形式が無効です。修正してもう一度お試しください。",
        requiredField: "この項目は必須です。",
        operationFailed: "操作は失敗しました。もう一度お試しください。"
      },
      success: {
        operationCompleted: "操作は正常に完了しました!",
        channelSaved: "チャンネルは正常に保存されました。",
        transferCompleted: "転送が正常に完了しました。"
      },
      variaveis: {
        0: {
          label: "名前",
          value: "{{名前}}"
        },
        1: {
          label: "挨拶",
          value: "{{挨拶}}"
        },
        2: {
          label: "プロトコル",
          value: "{{プロトコル}}"
        },
        3: {
          label: "メールアドレス（可能な場合）",
          value: "{{Eメール}}"
        },
        4: {
          label: "電話",
          value: "{{電話番号}}"
        },
        5: {
          label: "カンバン（ある場合）",
          value: "{{カンバン}}"
        },
        6: {
          label: "付き添い者（付き添いの場合）",
          value: "{{ユーザー}}"
        },
        7: {
          label: "担当者のメールアドレス（サービス中の場合）",
          value: "{{ユーザーメールアドレス}}"
        },
        8: {
          label: "名（ある場合）",
          value: "{{ファーストネーム}}"
        },
        9: {
          label: "姓（ある場合）",
          value: "{{苗字}}"
        },
        10: {
          label: "会社名（ある場合）",
          value: "{{ビジネス名}}"
        }
      },
      variaveisAniversario: {
        0: {
          label: "名前",
          value: "{{名前}}"
        },
        1: {
          label: "挨拶",
          value: "{{挨拶}}"
        },
        2: {
          label: "メールアドレス（可能な場合）",
          value: "{{Eメール}}"
        },
        3: {
          label: "電話",
          value: "{{電話番号}}"
        },
        4: {
          label: "名（ある場合）",
          value: "{{ファーストネーム}}"
        },
        5: {
          label: "姓（ある場合）",
          value: "{{苗字}}"
        },
        6: {
          label: "会社名（ある場合）",
          value: "{{ビジネス名}}"
        }
      }
    },
    sessaoTenant: {
      communicationChannels: "コミュニケーションチャネル",
      tenant: "テナント",
      name: "名前",
      status: "状態",
      session: "セッション",
      number: "番号",
      lastUpdate: "最終更新日",
      default: "標準",
      actions: "アクション",
      editConnection: "接続を編集",
      deleteConnection: "接続を削除",
      deleteAttention: "注意！！本当に削除しますか?",
      deleteWarning: "すでにその WhatsApp で通話を生成している場合は、削除しないことをお勧めします。",
      yes: "はい",
      no: "いいえ",
      errorLoadingColors: "色の読み込みエラー"
    },
    sessaoTenantStatus: {
      waitingQrCode: "QRコードの読み取りを待っています",
      clickQrCodeButton: "「QRコード」ボタンをクリックし、携帯電話でQRコードをスキャンしてセッションを開始します。",
      connectionFailed: "このチャネルの通信を開始できませんでした。",
      whatsappCheck: "携帯電話がインターネットに接続されていることを確認してもう一度お試しください。または、新しいQRコードをリクエストしてください。",
      telegramCheck: "もう一度接続してみてください。エラーが解決しない場合は、トークンが正しいことを確認してください。",
      instagramCheck: "もう一度接続してみてください。エラーが解決しない場合は、資格情報が正しいことを確認してください。",
      connectionEstablished: "接続が確立されました!",
      connectionLost: "携帯電話の接続が失われました",
      ensureInternet: "携帯電話がインターネットに接続され、WhatsAppが開いていることを確認するか、「切断」ボタンをクリックして新しいQRコードを取得してください。",
      establishingConnection: "接続を確立しています。",
      thisMayTakeTime: "しばらく時間がかかるかもしれません...",
      lastUpdate: "最終更新日:"
    },
    relatorioContatosAtendimento: {
      yes: "はい",
      no: "いいえ",
      sheetName: "報告",
      sheetTitle: " サービスレポート",
      title: "チケットレポート",
      filtersLegend: "フィルター（チケット作成日）",
      startDate: "始める",
      endDate: "終わり",
      status: {
        status: "状態",
        open: "開ける",
        closed: "閉鎖",
        pending: "保留中"
      },
      queues: "キュー",
      channels: "チャンネル",
      demands: "要求",
      connections: "接続",
      users: "ユーザー",
      minValue: "最小値",
      maxValue: "最大値",
      generateButton: "生成するには",
      printButton: "印刷",
      excelButton: "エクセル",
      selectStatus: "ステータスを選択",
      selectQueues: "キューを選択",
      selectChannels: "チャンネルを選択",
      selectDemands: "要求を選択",
      selectConnections: "接続を選択",
      selectUsers: "ユーザーを選択",
      inputMinValue: "最小値を入力してください",
      inputMaxValue: "最大値を入力してください",
      tableHeaders: {
        ticketNotes: "観察",
        id: "ID",
        status: "状態",
        name: "名前",
        number: "番号",
        connection: "繋がり",
        lastMessage: "最後のメッセージ",
        unreadMessages: "未読メッセージ",
        demand: "要求",
        queues: "キュー",
        channel: "チャネル",
        value: "価値",
        creationDate: "作成日"
      },
      notifications: {
        loadError: "データの読み込み中にエラーが発生しました。",
        noDates: "日付を入力してレポートを生成します。",
        noQueues: "レポートを生成するキューを選択します。",
        reportGenerated: "レポートが正常に生成されました。",
        exportingError: "テーブルのエクスポート中にエラーが発生しました。",
        loadingMotives: "要求の読み込み中に問題が発生しました。",
        loadingUsers: "ユーザーの読み込み中に問題が発生しました。",
        loadingQueues: "キューの読み込み中にエラーが発生しました。"
      }
    },
    relatorioContatosCarteira: {
      sheetName: "報告",
      sheetTitle: " サービスレポート",
      title: "ポートフォリオ別連絡先レポート",
      filters: "フィルター",
      tableHeaders: {
        name: "名前",
        whatsapp: "ワッツアップ",
        email: "Eメール",
        wallets: "ウォレット"
      },
      generateButton: "レポートを生成する",
      printButton: "印刷",
      excelButton: "Excelにエクスポート",
      notifications: {
        selectWallet: "エラー...レポートを生成するには、少なくとも 1 つのポートフォリオを選択する必要があります。",
        reportGenerated: "レポートが正常に生成されました。"
      }
    },
    relatorioContatosEstado: {
      sheetName: "報告",
      sheetTitle: " サービスレポート",
      title: "州別接触レポート",
      filters: "フィルター",
      tableHeaders: {
        name: "名前",
        whatsapp: "ワッツアップ",
        email: "Eメール",
        state: "州"
      },
      generateButton: "レポートを生成する",
      printButton: "印刷",
      excelButton: "Excelにエクスポート",
      notifications: {
        selectState: "エラー...レポートを生成するには、少なくとも 1 つの州を選択する必要があります。",
        reportGenerated: "レポートが正常に生成されました。"
      }
    },
    relatorioContatosEtiqueta: {
      sheetName: "報告",
      sheetTitle: " サービスレポート",
      title: "タグ別連絡先レポート",
      filters: "フィルター",
      tableHeaders: {
        name: "名前",
        whatsapp: "ワッツアップ",
        email: "Eメール",
        tags: "タグ"
      },
      generateButton: "レポートを生成する",
      printButton: "印刷",
      excelButton: "Excelにエクスポート",
      notifications: {
        selectTags: "エラー...レポートを生成するには、少なくとも 1 つのラベルを選択する必要があります。",
        reportGenerated: "レポートが正常に生成されました。"
      }
    },
    relatorioContatosGeral: {
      sheetName: "報告",
      sheetTitle: " サービスレポート",
      title: "連絡先レポート",
      filters: "フィルター（連絡先作成日）",
      tableHeaders: {
        empty: "空の",
        extraInfo: "追加情報",
        name: "名前",
        whatsapp: "ワッツアップ",
        email: "Eメール"
      },
      generateButton: "レポートを生成する",
      printButton: "印刷",
      excelButton: "Excelにエクスポート",
      notifications: {
        reportGenerated: "レポートが正常に生成されました。"
      }
    },
    relatorioContatosResumo: {
      sheetName: "報告",
      sheetTitle: " サービスレポート",
      title: "ユーザーサービス概要レポート",
      filters: "フィルター（サービス日）",
      tableHeaders: {
        name: "名前",
        email: "Eメール",
        pending: "保留中",
        inProgress: "稼働中",
        resolved: "解決済み",
        total: "合計"
      },
      generateButton: "レポートを生成する",
      printButton: "印刷",
      excelButton: "Excelにエクスポート",
      notifications: {
        reportGenerated: "レポートが正常に生成されました。"
      }
    },
    relatorioContatosKanban: {
      sheetName: "報告",
      sheetTitle: " サービスレポート",
      title: "カンバンによる連絡レポート",
      filters: "フィルター",
      tableHeaders: {
        name: "名前",
        whatsapp: "ワッツアップ",
        email: "Eメール",
        kanban: "カンバン"
      },
      generateButton: "レポートを生成する",
      printButton: "印刷",
      excelButton: "Excelにエクスポート",
      notifications: {
        reportGenerated: "レポートが正常に生成されました。",
        selectKanban: "おっと...レポートを生成するには、少なくとも 1 つのカンバンを選択する必要があります。"
      }
    },
    webphonecall: {
      callStatus: {
        accept: "承認済み",
        accept_elsewhere: "他のユーザーによって承認されました",
        reject_elsewhere: "他のユーザーによって拒否されました",
        terminate: "完了",
        reject: "拒否",
        outcoming_calling: "呼び出し",
        preaccept: "呼び出し",
        relaylatency: "呼び出し",
        unknown: "未知"
      },
      tooltips: {
        clear: "掃除する",
        close: "閉じる",
        call: "接続するには",
        hangUp: "電源を切る",
        mute: "変異",
        unmute: "ミュート解除"
      },
      labels: {
        keypad: "キーボード",
        display: "画面",
        duration: "間隔"
      },
      placeholders: {
        phoneNumber: "番号を入力してください"
      }
    },
    webphone: {
      callStatus: {
        accept: "承認済み",
        accept_elsewhere: "他のユーザーによって承認されました",
        reject_elsewhere: "他のユーザーによって拒否されました",
        terminate: "完了",
        reject: "拒否",
        outcoming_calling: "呼び出し",
        preaccept: "呼び出し",
        relaylatency: "呼び出し",
        offer: "コールオファー",
        unknown: "未知"
      },
      tooltips: {
        clear: "掃除する",
        close: "閉じる",
        call: "接続するには",
        hangUp: "電源を切る",
        accept: "受け入れる",
        reject: "拒否する",
        mute: "変異",
        unmute: "ミュート解除"
      },
      labels: {
        duration: "間隔",
        caller: "発信者",
        inbox: "受信トレイ",
        phoneNumber: "電話番号"
      },
      placeholders: {
        phoneNumber: "番号を入力してください"
      }
    },
    chatgptField: {
      placeholders: {
        apiKey: "ChatGpt APIキーを入力してください",
        orgId: "組織IDを入力してください",
        offKeyword: "ChatGptをオフにするキーワード",
        prompt: "ChatGptのプロンプト"
      }
    },
    delayField: {
      placeholders: {
        delayValue: "遅延値を秒単位で入力してください"
      }
    },
    typebotField: {
      placeholders: {
        url: "タイプボットのURLを入力",
        name: "タイプボットの名前を入力してください",
        offKeyword: "タイプボットをオフにするキーワード",
        restartKeyword: "Typebotを再起動するためのキーワード"
      }
    },
    mediaField: {
      labels: {
        uploadFile: "メディア構成メッセージ",
        replaceFile: "ファイルの置換",
        downloadPdf: "PDFをダウンロード",
        captionPlaceholder: "キャプション"
      },
      errors: {
        fileError: "ファイルの読み込みエラー",
        checkFiles: "アップロードしたファイルを確認して、もう一度お試しください。"
      }
    },
    messageField: {
      placeholders: {
        typeMessage: "ここにメッセージを入力してください..."
      },
      tooltips: {
        emoji: "絵文字",
        variables: "変数"
      },
      variables: {
        name: "名前",
        greeting: "挨拶",
        protocol: "プロトコル",
        email: "メールアドレス（可能な場合）",
        phoneNumber: "電話",
        kanban: "カンバン（ある場合）",
        user: "付き添い者（付き添いの場合）",
        userEmail: "担当者のメールアドレス（サービス中の場合）",
        firstName: "名（ある場合）",
        lastName: "姓（ある場合）",
        businessName: "会社名（ある場合）"
      }
    },
    messageOptionField: {
      placeholders: {
        typeMessage: "ここにメッセージを入力してください...",
        options: "オプション"
      },
      hints: {
        options: "オプションは、ターゲット チャネルのサポートに応じて、リスト/ボタンまたはプレーン テキストとして扱われます。"
      },
      tooltips: {
        emoji: "絵文字"
      }
    },
    webhookField: {
      placeholder: "Webhook を追加する (GET)",
      tooltip: {
        variables: "変数"
      },
      variables: {
        name: "名前",
        greeting: "挨拶",
        protocol: "プロトコル",
        email: "メールアドレス（可能な場合）",
        phoneNumber: "電話",
        kanban: "カンバン（ある場合）",
        user: "付き添い者（付き添いの場合）",
        userEmail: "担当者のメールアドレス（サービス中の場合）",
        firstName: "名（ある場合）",
        lastName: "姓（ある場合）",
        businessName: "会社名（ある場合）"
      }
    },
    nodeForm: {
      ChatGPTField: "チャットGPT",
      ChatFlowField: "チャットボットフロー",
      MessageField: "メッセージ",
      MediaField: "メディア",
      TypebotField: "タイプボット",
      ChatgptField: "チャットGpt",
      DelayField: "遅れ",
      TagField: "ラベル",
      KanbanField: "カンバン",
      WebhookField: "ウェブフック",
      routeTo: "ルート",
      key: "鍵",
      redefine: "リセット",
      welcomeMessage: "挨拶メッセージ（キュー/ユーザー）",
      welcomeMessage2: "ボットがキューまたはユーザーにサービスを誘導すると、このメッセージが送信されます。",
      fallbackMessage: "期待される応答が送信されない場合",
      fallbackMessage2: "この例外は、クライアントから送信された応答がステージ条件に従って期待値と一致しない場合に適用されます。",
      keyWord: "フローを開始するためのキーワード",
      keyWord2: "このインタラクションは、クライアントが定義されたキーワードを送信するとトリガーされ、クライアントは構成されたキュー/ユーザーに転送されます。",
      noAnswer: "応答なし",
      noAnswer2: "指定された時間が経過しても顧客が応答しない場合、ボットは指定されたキュー/ユーザーにリクエストを転送します。",
      hourMessage: "不在メッセージ",
      hourMessage2: "指定された時間が経過しても顧客が応答しない場合、以前に選択した設定が TERMINATE であれば、ボットはこのメッセージを送信します。",
      maxAttempts: "ボットの最大試行回数",
      maxAttempts2: "質問/回答の最大再試行回数を超えた後、顧客が有効な応答を送信しない場合、ボットは設定されたキュー/ユーザーに応答を転送します。",
      message: "メッセージ",
      message2: "フィードバックメッセージ",
      firstInteraction: "最初のインタラクションでのターゲティング",
      firstInteraction2: "このインタラクションは顧客との最初のインタラクションでトリガーされ、顧客は設定されたキュー/ユーザーに転送されます。",
      outBussinesHour: "営業時間外の場合",
      outBussinesHour2: "このインタラクションは、顧客がサービス時間外にメッセージを送信した場合にトリガーされ、顧客は設定されたキュー/ユーザーに転送されます。",
      selfDistribution: "自動配信サービス",
      selfDistribution2: "いいえ: 無効",
      selfDistribution3: "ランダム: ユーザーをランダムに設定します。",
      selfDistribution7: "バランス: キュー内のユーザーに対してバランスのとれた方法でユーザーを設定します。",
      selfDistribution4: "いいえ",
      closeTicket: "サービス終了",
      closeTicket2: "お客様が想定される情報の一部を入力すると、サービスは終了します。",
      endMessage: "終了メッセージ（キュー/ユーザー）",
      endMessage2: "ボットがキューまたはユーザーへのサービス提供を終了すると、このメッセージが送信されます。",
      warning1: "ステージは最初の接触を表す",
      warning2: "- これが顧客との最初の接触である場合、システムは",
      warning3: "顧客の情報をカレンダーに自動的に保存します。",
      warning4: "- ボットは顧客が開始したサービスと対話します。",
      warning5: "- サービスがユーザーに引き継がれると、ボットは対話を停止します。",
      warning6: "- TypebotとChatGPTとのやり取りは常にステップの最後のノードである必要があります。",
      warning7: "内部チャットボットはオフになり、定義された統合でサービスが継続されます。",
      selfDistribution5: "ランダム",
      selfDistribution6: "バランスの取れた",
      emoji: "絵文字",
      buttons: {
        addStep: "新しいステージ",
        saveFlow: "ストリームを保存",
        reorder: "再注文",
        addInteraction: {
          message: "メッセージを送信",
          media: "ドキュメント、ビデオ、オーディオ、その他のファイルを送信します。",
          typebot: "タイプボットを追加",
          chatgpt: "ChatGPTを追加",
          delay: "遅延を追加",
          tag: "タグを追加",
          kanban: "カンバンを追加",
          webhook: "Webhook を追加する (GET)",
          newFlow: "新しいフローを開始する"
        },
        addCondition: "新しい状態"
      },
      labels: {
        timesAttempted: "試行回数",
        flow: "フロー構成",
        stepName: "名前",
        interactions: "相互作用",
        conditions: "条件",
        if: "もし",
        responses: "回答",
        routeTo: "ルーティング",
        step: "ステージ",
        queue: "列",
        user: "ユーザー",
        closeTicket: "サービス終了",
        channel: "チャンネル",
        time: "時間（分）",
        parameters: "パラメータ",
        keyword: "トリガーワード",
        maxRetries: "最大試行回数",
        autoDistribute: "セルフ配布サービス",
        outOfHours: "営業時間外",
        firstInteraction: "最初のやり取り",
        endMessage: "閉会のメッセージ",
        welcomeMessage: "挨拶メッセージ",
        noResponse: "応答なし"
      },
      placeholders: {
        typeMessage: "ここにメッセージを入力してください...",
        keyword: "単語を入力してください",
        feedbackMessage: "フィードバックメッセージ",
        farewellMessage: "締めくくりのメッセージ"
      },
      hints: {
        queueRedirect: "このインタラクションは、クライアントが定義されたキーワードを送信したときにトリガーされます。",
        outHours: "顧客が営業時間外にメッセージを送信した場合。",
        autoDistribute: "サービスのためにキューからユーザーを選択します。",
        typeValue: "値を入力してEnterキーを押します"
      },
      options: {
        routeTo: {
          queue: "列",
          user: "ユーザー",
          close: "近い",
          channel: "チャネル"
        }
      }
    },
    monitor: {
      monitor: "モニター",
      title: "システム監視",
      usage: "使用",
      cores: "コア",
      memory: "メモリ",
      total: "合計",
      free: "無料",
      used: "使用済み",
      usedPercentage: "使用率",
      uptime: "稼働時間"
    },
    common: {
      duplicate: "複製",
      enableChatgptAllBanner: "注意: すべてのチャネルの資格情報を構成します。この設定を有効にすると、どのチャネルでも作成されたすべての新しいチケットに ChatGPT 統合が自動的に適用されます。この設定はすべてのサービス チャネルに影響します。",
      enableClaudeAllBanner: "注意: すべてのチャネルの資格情報を構成します。この設定を有効にすると、どのチャネルでも作成されたすべての新しいチケットは自動的に Claude 統合を受け取ります。この設定はすべてのサービス チャネルに影響します。",
      enableDeepseekAllBanner: "注意: すべてのチャネルの資格情報を構成します。この設定を有効にすると、どのチャネルでも作成されたすべての新しいチケットに Deepseek 統合が自動的に適用されます。この設定はすべてのサービス チャネルに影響します。",
      enableDialogflowAllBanner: "注意: すべてのチャネルの資格情報を構成します。この設定を有効にすると、どのチャネルでも作成されたすべての新しいチケットは自動的に Dialogflow 統合を受け取ります。この設定はすべてのサービス チャネルに影響します。",
      enableDifyAllBanner: "注意: すべてのチャネルの資格情報を構成します。この設定を有効にすると、どのチャネルでも作成されたすべての新しいチケットは自動的に Dify 統合を受け取ります。この設定はすべてのサービス チャネルに影響します。",
      enableGeminiAllBanner: "注意: すべてのチャネルの資格情報を構成します。この設定を有効にすると、どのチャネルでも作成されたすべての新しいチケットは自動的に Gemini 統合を受け取ります。この設定はすべてのサービス チャネルに影響します。",
      enableGrokAllBanner: "注意: すべてのチャネルの資格情報を構成します。この設定を有効にすると、どのチャネルでも作成されたすべての新しいチケットは自動的に Grok 統合を受け取ります。この設定はすべてのサービス チャネルに影響します。",
      enableLmAllBanner: "注意: すべてのチャネルの資格情報を構成します。この設定を有効にすると、どのチャネルでも作成されたすべての新しいチケットが自動的に LM 統合を受け取ります。この設定はすべてのサービス チャネルに影響します。",
      enableN8NAllBanner: "注意: すべてのチャネルの資格情報を構成します。この設定を有効にすると、どのチャネルでも作成されたすべての新しいチケットは自動的に N8N 統合を受け取ります。この設定はすべてのサービス チャネルに影響します。",
      enableOllamaAllBanner: "注意: すべてのチャネルの資格情報を構成します。この設定を有効にすると、どのチャネルでも作成されたすべての新しいチケットは自動的に Ollama 統合を受け取ります。この設定はすべてのサービス チャネルに影響します。",
      enableQwenAllBanner: "注意: すべてのチャネルの資格情報を構成します。この設定を有効にすると、どのチャネルでも作成されたすべての新しいチケットに Qwen の統合が自動的に適用されます。この設定はすべてのサービス チャネルに影響します。",
      enableTypebotAllBanner: "注意: すべてのチャネルの資格情報を構成します。この設定を有効にすると、どのチャネルでも作成されたすべての新しいチケットに Typebot 統合が自動的に適用されます。この設定はすべてのサービス チャネルに影響します。",
      espiarAtendimento: "スパイサービス",
      atualizar: "更新するには",
      dadosAtualizados: "データが正常に更新されました。",
      erroAtualizacao: "データの更新中にエラーが発生しました。",
      funil: "漏斗",
      accessDenied: "アクセスが拒否されました！このページにアクセスする権限がありません。",
      loadMoreTickets: "チケットを検索しています... 必要に応じて、「さらにチケットを読み込む」の横にあるボタンを 1 回以上クリックして、古いチケットを一覧表示します。",
      oldMessage: "古いメッセージです。上にスクロールして履歴を読み込んでください...",
      rollTop: "上にスクロールしてメッセージを見つけようとしています...",
      messageNotFound: "メッセージが見つかりません!",
      fullscreen: "全画面表示",
      info: "情報",
      addInfo: "情報を追加する",
      hours: "時間",
      minutes: "分",
      confirmDeleteElement: "要素 ({idx}) を本当に削除しますか?",
      confirmDeleteCondition: "条件 ({idx}) を本当に削除しますか?",
      invalidDate: "無効な日付",
      pay: "請求書",
      version: "バージョン",
      resume: "要約する",
      readMore: "続きを読む",
      redefineError: "パスワードのリセット中にエラーが発生しました",
      recoverSucess: "パスワードのリセットに成功しました。",
      recoverError: "パスワードのリセットをリクエスト中にエラーが発生しました",
      recoverSend: "パスワード回復メールが正常に送信されました。",
      limitExceed: "ログイン試行回数が多すぎます。 1分後にもう一度お試しください",
      loginSuccess: "ログインに成功しました！",
      busyLine: "回線が混み合っています。しばらくしてからもう一度お試しいただくか、アップグレードしてください。",
      system: "システム",
      newClientPending: "新規クライアント保留中",
      client: "お客様： ",
      loading: "読み込み中...",
      errorOccurred: "エラーが発生しました",
      errorFetchingData: "データの取得中にエラーが発生しました",
      noData: "データなし",
      notInformed: "通知なし",
      resolve: "解決する",
      register: "登録する",
      unknown: "未知",
      message: "メッセージ",
      edited: "編集済み",
      sync: "同期",
      reply: "応答するには",
      forward: "転送するには",
      markToForward: "複数転送（チェック）",
      react: "反応する",
      edit: "編集",
      delete2: "消去",
      download: "下がる",
      download2: "下がる",
      contact: "接触",
      typeMessage: "メッセージを入力してください...",
      emoji: "絵文字",
      types: "種類",
      ok: "わかりました",
      cancel: "キャンセル",
      start: "始める",
      close: "閉じる",
      confirm: "確認する",
      send: "送信する",
      updated: "更新しました！",
      users: "ユーザー",
      dateHourFormat: "dd/MM/yyyy 時:分:秒",
      dateFormat: "日/月/年",
      active: "アクティブ",
      actions: "アクション",
      description: "説明",
      import: "輸入",
      save: "保存",
      add: "追加するには",
      delete: "消去",
      no: "いいえ",
      yes: "はい",
      out: "外出する",
      continue: "続く",
      attention: "注意！！",
      search: "検索...",
      lang: "pt-BR",
      variables: {
        name: "名前",
        email: "メールアドレス（可能な場合）",
        phoneNumber: "電話",
        kanban: "カンバン（ある場合）",
        firstName: "名（ある場合）",
        lastName: "姓（ある場合）",
        businessName: "会社名（ある場合）"
      },
      notifications: {
        success: "構成が変更されました!",
        error: "エラーが発生しました。"
      },
      status: {
        pending: "保留中",
        received: "受け取った",
        overdue: "延滞",
        unknown: "ステータス不明"
      }
    },
    funil: {
      todos: "全て",
      valorMin: "最小値",
      valorMax: "最大値",
      itemsPerPage: "ページあたりの項目数",
      filter: "フィルター",
      oportunidadeAtualizada: "機会が正常に更新されました",
      oportunidadeCriada: "機会が正常に作成されました",
      erroSalvar: "機会の保存中にエラーが発生しました",
      erroEnvioEmail: "メール送信エラー",
      emailDestinatario: "受信者のメールアドレス",
      camposObrigatorios: "必須項目",
      semEmailContato: "連絡先メールアドレスがありません",
      mensagemEmail: "メールメッセージ",
      assuntoEmail: "メールの件名",
      enviarEmail: "メールを送信",
      emailError: "メール送信エラー",
      emailErrorDetails: "エラーを判別できません",
      dataAnteriorNaoPermitida: "日付は現在日より前にはできません",
      nome: "名前",
      numero: "番号",
      email: "Eメール",
      dataCriacao: "作成日",
      novaOportunidade: "新たな機会",
      calendar: "カレンダー",
      buscarPorTermoPlaceholder: "検索する語句を入力してください",
      buscarPorTermo: "用語で検索",
      dataInicio: "開始日",
      dataFim: "終了日",
      limiteRegistros: "記録制限",
      registrosPorPagina: "ページあたりのレコード数",
      total: "合計",
      semDescricao: "説明はありません",
      etapas: "ステージ",
      contato: "接触",
      noventaDiasLabel: "過去90日間",
      filterByStage: "ステップでフィルタリング",
      filterByResponsible: "責任者によるフィルタリング",
      filterByPipeline: "ファネルでフィルタリング",
      aberto: "開ける",
      ganho: "得",
      perdido: "失った",
      export: "輸出",
      exportCSV: "CSVエクスポート",
      oportunidadesValue: "機会",
      pipelinesValue: "パイプライン",
      etapasValue: "手順",
      noDataToExport: "エクスポートするデータがありません",
      filterByStatus: "ステータスでフィルタリング",
      filterByPeriod: "期間でフィルタリング",
      fitlerByResponsible: "責任者によるフィルタリング",
      oportunidadeStatus: "機会ステータス",
      oportunidadePorResponsavel: "責任者による機会",
      evolucaoDasOportunidades: "機会の進化",
      ticketMedio: "平均チケット",
      todosLabel: "全て",
      abertosLabel: "開ける",
      ganhosLabel: "収益",
      perdidosLabel: "失った",
      seteDiasLabel: "過去7日間",
      trintaDiasLabel: "過去30日間",
      noventeDiasLabel: "過去90日間",
      noResponsible: "責任はない",
      oportunidades: "機会",
      criado: "創設された事業",
      emAberto: "営業中",
      negocioGanho: "ビジネス勝利",
      negocioPerdido: "失われたビジネス",
      taxaNegociosGanhos: "獲得した事業税率",
      dashBoard: "コントロールパネル",
      pipelines: "ファネル",
      kanban: "カンバン",
      ultimaEtapa: "これはパイプラインの最後のステップです",
      deletarOportunidade: "この機会を削除してもよろしいですか?",
      oportunidadeDeletada: "機会が正常に削除されました",
      erroAoDeletar: "機会の削除中にエラーが発生しました",
      atencao: "注意",
      nao: "いいえ",
      sim: "はい",
      cancelar: "キャンセル",
      salvar: "保存",
      fechar: "閉じる",
      adicionar: "追加するには",
      editar: "編集",
      deletar: "消去",
      oportunidadeVencendo: "機会獲得",
      venceEm: "勝利",
      dias: " 日）",
      verDetalhes: "詳細を見る",
      semMovimentacao: "動きなし",
      estaHa: "ありますか",
      diasSemMovimentacao: "動きのない日々",
      atualizar: "更新するには",
      valorAlto: "高価値",
      comValorDe: "USDの価値を持つ ",
      etapaEstagnada: "停滞期",
      diasNaEtapa: "舞台での日々",
      avancarEtapa: "次のステップ",
      semResponsavel: "責任はない",
      reponsavelAlerta: "担当者が指定されていない",
      designar: "指定する",
      fechamentoPrevisto: "終わりに",
      dataProxima: "締め切り日が近づいています！",
      criadoEm: "作成年",
      detalhesOportunidade: "機会の詳細",
      pipeline: "漏斗",
      etapa: "ステージ",
      status: "状態",
      valor: "価値",
      valoresData: "値と日付",
      previsao: "終値予測",
      ultimaUpdate: "最終更新日",
      responsaveis: "責任者",
      basicas: "基本情報",
      lead: "鉛",
      responsavel: "責任者",
      descricao: "説明",
      produtos: "製品",
      historicoAtividades: "活動履歴",
      valorMinimo: "最小値",
      valorMaximo: "最大値",
      limparFiltros: "フィルターをクリア",
      esteMes: "今月",
      mesAnterior: "前月",
      ultimos7dias: "過去7日間",
      ultimos30dias: "過去30日間",
      ultimos90dias: "過去90日間",
      hoje: "今日",
      valorDesc: "値（最高から最低）",
      valorAsc: "値（最低から最高）",
      criacaoDesc: "作成日（新しい順）",
      criacaoAsc: "作成日（古い順）",
      previsaoFechamento: "終値予測",
      editarOportunidade: "編集の機会",
      criarOportunidade: "機会を創出する",
      pipeEtapa: "ファネルとステージ",
      selecioneData: "予定締め切り日を選択してください",
      dataObrigatoria: "日付は必須です",
      dataFutura: "日付は将来の日付でなければなりません",
      loadError: "必要なデータの読み込み中にエラーが発生しました",
      contactError: "連絡先の読み込み中にエラーが発生しました",
      editarPipe: "ファネルを編集",
      novoPipe: "新しいファネル",
      nomePipe: "ファネル名",
      campoObrigatorio: "必須項目",
      acoes: "アクション",
      excluirPipeline: "このファネルを削除してもよろしいですか?",
      funilDeletado: "ファネルが正常に削除されました",
      erroAoDeletarFunil: "ファネルの削除中にエラーが発生しました",
      pipeTitle: "ファネル"
    },
    asteriskWebphone: {
      conected: "接続されています",
      setNumber: "番号を入力してください",
      callReceived: "通話を受け取りました",
      disconnectedWebphone: "Webphoneが切断されました",
      calling: "通話中...",
      callError: "通話の開始中にエラーが発生しました",
      callReceivedError: "通話の受け取り中にエラーが発生しました",
      callEnded: "通話が終了しました",
      callEndedError: "通話の終了中にエラーが発生しました",
      callReceived: "通話を受け取りました",
    },
    configuracaoTutoriais: {
      title: 'チュートリアル',
      create: 'チュートリアルを作成',
      description: '説明',
      link: 'リンク',
      thumbnail: 'サムネイル',
      isActive: '有効',
      edit: '編集',
      deleteConfirmation: 'このチュートリアルを削除してもよろしいですか？',
      tutorialDeleted: 'チュートリアルが正常に削除されました',
      columns: {
        title: 'タイトル',
        link: 'リンク',
        isActive: '有効',
        acoes: '操作',
        thumbnail: 'サムネイル',
        description: '説明',
        actions: '操作',
        edit: '編集',
        delete: '削除',
        cancel: 'キャンセル',
        id: 'ID',
      },
      notifications: {
        duplicated: 'チュートリアルが正常に複製されました',
        errorDelete: 'チュートリアルの削除中にエラーが発生しました',
        errorDuplicate: 'チュートリアルの複製中にエラーが発生しました',
      }
    }    
  };