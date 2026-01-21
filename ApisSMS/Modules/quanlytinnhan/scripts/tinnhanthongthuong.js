/*----------------------------------------------
--Author: nnthuong
--Phone: 
--Date of created: 30/05/2018
--Input: 
--Output:
--API URL: 
--Note:
----------------------------------------------*/
function TinNhanThongBao() { };
TinNhanThongBao.prototype = {
    input_TNCG: '',
    input_TNDG: '',
    input_TNL: '',

    init: function () {
        var me = this;
        /*------------------------------------------
        --Discription: Initial system
        -------------------------------------------*/
        edu.system.page_load();
        /*------------------------------------------
        --Discription: Initial local
        -------------------------------------------*/
        me.page_load();
        /*------------------------------------------
        --Discription: [1] Action TinNhanKhoiTao
        -------------------------------------------*/
        $("#txtTuKhoa_TNTB").keypress(function (e) {
            if (e.which == 13) {
                e.preventDefault();

                var objRender = {
                    place_table_TNCG: "tblTinNhanChoGui_TNTB",
                    place_table_TNDG: "tblTinNhanDaGui_TNTB",
                    place_table_TNL: "tblTinNhanLoi_TNTB",
                    place_action: "action_send_tntb",
                    place_action_send: "btnSend_TNTB",
                    place_ask: "zone_send_tntb",
                    place_ask_action: "btnInit_Send",
                    place_total_TNKT: "lblTong_DaKhoiTao_TNTB",
                    place_total_TNCG: "lblTong_TinNhanChoGui_TNTB",
                    place_total_TNDG: "lblTong_TinNhanDaGui_TNTB",
                    place_total_TNL: "lblTong_TinNhanLoi_TNTB",
                    place_probar: "probar_GuiTin_TNTB",
                    place_notify: "notify_TNTB"
                }

                
                var obj_TinNhan_ChoGui = {
                    strDoiTuong_Id: "",
                    strTinhTrang_Id: 0,
                    strLoaiTin_Id: "THONGBAO",
                    iTinhTrang_Tien: 1,
                    strNguoiThucHien_Id: "",
                    strTuKhoa: edu.util.getValById("txtTuKhoa_TNTB"),
                }
                main_doc.QuanLyTinNhan.getList_TinNhan(obj_TinNhan_ChoGui, "", "", objRender);
            }
        });
        $("#btnSearch_TNTB").click(function () {
            var objRender = {
                place_table_TNCG: "tblTinNhanChoGui_TNTB",
                place_table_TNDG: "tblTinNhanDaGui_TNTB",
                place_table_TNL: "tblTinNhanLoi_TNTB",
                place_action: "action_send_tntb",
                place_action_send: "btnSend_TNTB",
                place_ask: "zone_send_tntb",
                place_ask_action: "btnInit_Send",
                place_total_TNKT: "lblTong_DaKhoiTao_TNTB",
                place_total_TNCG: "lblTong_TinNhanChoGui_TNTB",
                place_total_TNDG: "lblTong_TinNhanDaGui_TNTB",
                place_total_TNL: "lblTong_TinNhanLoi_TNTB",
                place_probar: "probar_GuiTin_TNTB",
                place_notify: "notify_TNTB"
            }

            
            var obj_TinNhan_ChoGui = {
                strDoiTuong_Id: "",
                strTinhTrang_Id: 0,
                strLoaiTin_Id: "THONGBAO",
                iTinhTrang_Tien: 1,
                strNguoiThucHien_Id: "",
                strTuKhoa: edu.util.getValById("txtTuKhoa_TNTB"),
            }
            main_doc.QuanLyTinNhan.getList_TinNhan(obj_TinNhan_ChoGui, "", "", objRender);
        });
        $("#btnRefresh_TNTB").click(function () {
            $("#txtTuKhoa_TNTB").val("");
            if (edu.util.checkActive_Tab("tab1")) {
                me.getList_TinNhanChoGui();
            }
            else if (edu.util.checkActive_Tab("tab2")) {
                me.getList_TinNhanDaGui();
            }
            else {
                me.getList_TinNhanLoi();
            }
        });
        /*------------------------------------------
        --Discription: [2] Action Tim kiem tin nhan DaGui
        -------------------------------------------*/
        $("#txtTuKhoa_TNTB_DG").keypress(function (e) {
            if (e.which == 13) {
                e.preventDefault();

                var objRender = {
                    place_table_TNCG: "tblTinNhanChoGui_TNTB",
                    place_table_TNDG: "tblTinNhanDaGui_TNTB",
                    place_table_TNL: "tblTinNhanLoi_TNTB",
                    place_action: "action_send_tntb",
                    place_action_send: "btnSend_TNTB",
                    place_ask: "zone_send_tntb",
                    place_ask_action: "btnInit_Send",
                    place_total_TNKT: "lblTong_DaKhoiTao_TNTB",
                    place_total_TNCG: "lblTong_TinNhanChoGui_TNTB",
                    place_total_TNDG: "lblTong_TinNhanDaGui_TNTB",
                    place_total_TNL: "lblTong_TinNhanLoi_TNTB",
                    place_probar: "probar_GuiTin_TNTB",
                    place_notify: "notify_TNTB"
                }

                
                var obj_TinNhan_DaGui = {
                    strDoiTuong_Id: "",
                    strTinhTrang_Id: 1,
                    strLoaiTin_Id: "THONGBAO",
                    iTinhTrang_Tien: -1,
                    strNguoiThucHien_Id: "",
                    strTuKhoa: edu.util.getValById("txtTuKhoa_TNTB_DG"),
                }
                main_doc.QuanLyTinNhan.getList_TinNhan(obj_TinNhan_DaGui, "", "", objRender);
            }
        });
        $("#btnSearch_TNTB_DG").click(function () {
            var objRender = {
                place_table_TNCG: "tblTinNhanChoGui_TNTB",
                place_table_TNDG: "tblTinNhanDaGui_TNTB",
                place_table_TNL: "tblTinNhanLoi_TNTB",
                place_action: "action_send_tntb",
                place_action_send: "btnSend_TNTB",
                place_ask: "zone_send_tntb",
                place_ask_action: "btnInit_Send",
                place_total_TNKT: "lblTong_DaKhoiTao_TNTB",
                place_total_TNCG: "lblTong_TinNhanChoGui_TNTB",
                place_total_TNDG: "lblTong_TinNhanDaGui_TNTB",
                place_total_TNL: "lblTong_TinNhanLoi_TNTB",
                place_probar: "probar_GuiTin_TNTB",
                place_notify: "notify_TNTB"
            }

            
            var obj_TinNhan_DaGui = {
                strDoiTuong_Id: "",
                strTinhTrang_Id: 1,
                strLoaiTin_Id: "THONGBAO",
                iTinhTrang_Tien: -1,
                strNguoiThucHien_Id: "",
                strTuKhoa: edu.util.getValById("txtTuKhoa_TNTB_DG"),
            }
            main_doc.QuanLyTinNhan.getList_TinNhan(obj_TinNhan_DaGui, "", "", objRender);
        });
        /*------------------------------------------
        --Discription: [1] Action TinNhanChoGui
        -------------------------------------------*/
        $("#zone_send_tntb").delegate("#btnInit_Send", "click", function () {
            main_doc.QuanLyTinNhan.genHTML_ActionSend();
        });
        $("#action_send_tntb").delegate("#btnSend_TNTB", "click", function () {
            //1. notify start to send
            var obj = {
                title: "Thông báo",
                content: "Hệ thống đang gửi tin...!",
                time: 5000,
            }
            edu.system.alertTimer(obj);
            //2. khoi tao tin nhan can gui
            var obj_TinNhan_ChoGui = {
                strDoiTuong_Id      : "",
                strTinhTrang_Id     : 0,
                strLoaiTin_Id       : "THONGBAO",
                iTinhTrang_Tien     : 1,
                strNguoiThucHien_Id : "",
                strTuKhoa           : edu.util.getValById("txtTuKhoa_TNTB"),
            }
            //3. gui tin nhan
            main_doc.QuanLyTinNhan.proSeqMain_Send(obj_TinNhan_ChoGui);
        });
        /*------------------------------------------
        --Discription: [1] Action TinNhanDaGui
        -------------------------------------------*/
        $(".btnClose_TNDG").click(function () {
            edu.util.toggle_overide("zone-bus-tndg-tntb", "zone_info_tndg_tntb");
        });
        $("#btnDetail_DaGui_TNTB").click(function () {
            edu.util.toggle_overide("zone-bus-tndg-tntb", "zone_list_tndg_tntb");
        });
        /*------------------------------------------
        --Discription: [1] Action TinNhanLoi
        -------------------------------------------*/
        $(".btnClose_TNL").click(function () {
            edu.util.toggle_overide("zone-bus-tnl-tntb", "zone_info_tnl_tntb");
        });
        $("#btnDetail_GuiLoi_TNTB").click(function () {
            edu.util.toggle_overide("zone-bus-tnl-tntb", "zone_list_tnl_tntb");
        });
        $("#btnDeleteTinChoGui").click(function () {
            var arrChecked_Id = $("#tblTinNhanChoGui_TNTB tbody tr");
            edu.system.confirm("Bạn có chắc chắn xóa " + arrChecked_Id.length + " dữ liệu không?");
            $("#btnYes").click(function (e) {
                edu.system.alert('<div id="zoneprocessXXXX"></div>');
                edu.system.genHTML_Progress("zoneprocessXXXX", arrChecked_Id.length);
                for (var i = 0; i < arrChecked_Id.length; i++) {
                    me.delete_TinChoiGui(arrChecked_Id[i].id);
                }
            });
        });
    },
    /*------------------------------------------
    --Discription: Ham chung
    -------------------------------------------*/
    page_load: function () {
        var me = this;
        //1.interface
        edu.util.toggle_overide("zone-bus-tndg-tntb", "zone_info_tndg_tntb");
        edu.util.toggle_overide("zone-bus-tnl-tntb", "zone_info_tnl_tntb");
        //2.config
        //==> Code for TinhTrang_Id [0 - not send] [1- sent] [-1 - send error]
        //==> Code for iTinhTrang_Tien [1 - have money] [0 - run out of money]

        var objRender = {
            place_table_TNCG: "tblTinNhanChoGui_TNTB",
            place_table_TNDG: "tblTinNhanDaGui_TNTB",
            place_table_TNL: "tblTinNhanLoi_TNTB",
            place_action: "action_send_tntb",
            place_action_send: "btnSend_TNTB",
            place_ask: "zone_send_tntb",
            place_ask_action: "btnInit_Send",
            place_total_TNKT: "lblTong_DaKhoiTao_TNTB",
            place_total_TNCG: "lblTong_TinNhanChoGui_TNTB",
            place_total_TNDG: "lblTong_TinNhanDaGui_TNTB",
            place_total_TNL: "lblTong_TinNhanLoi_TNTB",
            place_probar: "probar_GuiTin_TNTB",
            place_notify: "notify_TNTB"
        };

        
        var obj_TinNhan_ChoGui = {
            strDoiTuong_Id      : "",
            strTinhTrang_Id     : 0, 
            strLoaiTin_Id       : "THONGBAO",
            iTinhTrang_Tien     : 1,
            strNguoiThucHien_Id : "",
            strTuKhoa           : edu.util.getValById("txtTuKhoa_TNTB"),
        }
        main_doc.QuanLyTinNhan.getList_TinNhan(obj_TinNhan_ChoGui, "", "", objRender);
        var obj_TinNhan_DaGui = {
            strDoiTuong_Id      : "",
            strTinhTrang_Id     : 1,
            strLoaiTin_Id       : "THONGBAO",
            iTinhTrang_Tien     : 1,
            strNguoiThucHien_Id : "",
            strTuKhoa: edu.util.getValById("txtTuKhoa_TNTB"),
        }
        main_doc.QuanLyTinNhan.getList_TinNhan(obj_TinNhan_DaGui, "", "", objRender);
        var obj_TinNhan_Loi = {
            strDoiTuong_Id      : "",
            strTinhTrang_Id     : -1,
            strLoaiTin_Id       : "THONGBAO",
            iTinhTrang_Tien     : 1,
            strNguoiThucHien_Id : "",
            strTuKhoa           : edu.util.getValById("txtTuKhoa_TNTB"),
        }
        main_doc.QuanLyTinNhan.getList_TinNhan(obj_TinNhan_Loi, "", "", objRender);
    },

    delete_TinChoiGui: function (Ids) {
        var me = this;
        //--Edit
        var obj_delete = {
            'action': 'SMS_QuanLyTinNhan/Xoa',

            'strIds': Ids,
            'strChucNang_Id': edu.system.strChucNang_Id,
            'strNguoiThucHien_Id': edu.system.userId
        };
        //default
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    obj = {
                        title: "",
                        content: "Xóa dữ liệu thành công!",
                        code: ""
                    };
                    edu.system.afterComfirm(obj);
                }
                else {
                    obj = {
                        title: "",
                        content: obj_delete + ": " + data.Message,
                        code: "w"
                    };
                    edu.system.afterComfirm(obj);
                }

            },
            error: function (er) {

                obj = {
                    title: "",
                    content: obj_delete + ": " + JSON.stringify(er),
                    code: "w"
                };
                edu.system.afterComfirm(obj);
            },
            type: "POST",
            action: obj_delete.action,

            complete: function () {
                edu.system.start_Progress("zoneprocessXXXX", function () {
                    me.page_load();
                });
            },
            contentType: true,

            data: obj_delete,
            fakedb: [
            ]
        }, false, false, false, null);
    },
}