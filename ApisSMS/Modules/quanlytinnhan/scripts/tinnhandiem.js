/*----------------------------------------------
--Author: nnthuong
--Phone: 
--Date of created: 30/05/2018
--Input: 
--Output:
--API URL: 
--Note:
----------------------------------------------*/
function TinNhanDiem() { };
TinNhanDiem.prototype = {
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
        $("#txtTuKhoa_TND").keypress(function (e) {
            if (e.which == 13) {
                e.preventDefault();
                var objRender = {
                    place_table_TNCG: "tblTinNhanChoGui_TND",
                    place_table_TNDG: "tblTinNhanDaGui_TND",
                    place_table_TNL: "tblTinNhanLoi_TND",
                    place_action: "action_send_tnd",
                    place_action_send: "btnSend_TND",
                    place_ask: "zone_send_tnd",
                    place_ask_action: "btnInit_Send",
                    place_total_TNKT: "lblTong_DaKhoiTao_TND",
                    place_total_TNCG: "lblTong_TinNhanChoGui_TND",
                    place_total_TNDG: "lblTong_TinNhanDaGui_TND",
                    place_total_TNL: "lblTong_TinNhanLoi_TND",
                    place_probar: "probar_GuiTin_TND",
                    place_notify: "notify_TND"
                };

                
                var objParam_ChoGui = {
                    strDoiTuong_Id: "",
                    strTinhTrang_Id: 0,
                    strLoaiTin_Id: "DIEM",
                    iTinhTrang_Tien: 1,
                    strNguoiThucHien_Id: "",
                    strTuKhoa: edu.util.getValById("txtTuKhoa_TND"),
                }
                main_doc.QuanLyTinNhan.getList_TinNhan(objParam_ChoGui, "", "", objRender);
            }
        });
        $("#btnSearch_TND").click(function () {
            var objRender = {
                place_table_TNCG: "tblTinNhanChoGui_TND",
                place_table_TNDG: "tblTinNhanDaGui_TND",
                place_table_TNL: "tblTinNhanLoi_TND",
                place_action: "action_send_tnd",
                place_action_send: "btnSend_TND",
                place_ask: "zone_send_tnd",
                place_ask_action: "btnInit_Send",
                place_total_TNKT: "lblTong_DaKhoiTao_TND",
                place_total_TNCG: "lblTong_TinNhanChoGui_TND",
                place_total_TNDG: "lblTong_TinNhanDaGui_TND",
                place_total_TNL: "lblTong_TinNhanLoi_TND",
                place_probar: "probar_GuiTin_TND",
                place_notify: "notify_TND"
            }

            
            var objParam_ChoGui = {
                strDoiTuong_Id: "",
                strTinhTrang_Id: 0,
                strLoaiTin_Id: "DIEM",
                iTinhTrang_Tien: 1,
                strNguoiThucHien_Id: "",
                strTuKhoa: edu.util.getValById("txtTuKhoa_TND"),
            }
            main_doc.QuanLyTinNhan.getList_TinNhan(objParam_ChoGui, "", "", objRender);
        });
        $("#btnRefresh_TND").click(function () {
            $("#txtTuKhoa_TND").val("");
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
        $("#txtTuKhoa_TND_DG").keypress(function (e) {
            if (e.which == 13) {
                e.preventDefault();

                var objRender = {
                    place_table_TNCG: "tblTinNhanChoGui_TND",
                    place_table_TNDG: "tblTinNhanDaGui_TND",
                    place_table_TNL: "tblTinNhanLoi_TND",
                    place_action: "action_send_tnd",
                    place_action_send: "btnSend_TND",
                    place_ask: "zone_send_tnd",
                    place_ask_action: "btnInit_Send",
                    place_total_TNKT: "lblTong_DaKhoiTao_TND",
                    place_total_TNCG: "lblTong_TinNhanChoGui_TND",
                    place_total_TNDG: "lblTong_TinNhanDaGui_TND",
                    place_total_TNL: "lblTong_TinNhanLoi_TND",
                    place_probar: "probar_GuiTin_TND",
                    place_notify: "notify_TND"
                }

                
                var obj_TinNhan_DaGui = {
                    strDoiTuong_Id: "",
                    strTinhTrang_Id: 1,
                    strLoaiTin_Id: "DIEM",
                    iTinhTrang_Tien: -1,
                    strNguoiThucHien_Id: "",
                    strTuKhoa: edu.util.getValById("txtTuKhoa_TND_DG"),
                }
                main_doc.QuanLyTinNhan.getList_TinNhan(obj_TinNhan_DaGui, "", "", objRender);
            }
        });
        $("#btnSearch_TND_DG").click(function () {
            var objRender = {
                place_table_TNCG: "tblTinNhanChoGui_TND",
                place_table_TNDG: "tblTinNhanDaGui_TND",
                place_table_TNL: "tblTinNhanLoi_TND",
                place_action: "action_send_tnd",
                place_action_send: "btnSend_TND",
                place_ask: "zone_send_tnd",
                place_ask_action: "btnInit_Send",
                place_total_TNKT: "lblTong_DaKhoiTao_TND",
                place_total_TNCG: "lblTong_TinNhanChoGui_TND",
                place_total_TNDG: "lblTong_TinNhanDaGui_TND",
                place_total_TNL: "lblTong_TinNhanLoi_TND",
                place_probar: "probar_GuiTin_TND",
                place_notify: "notify_TND"
            }

            
            var obj_TinNhan_DaGui = {
                strDoiTuong_Id: "",
                strTinhTrang_Id: 1,
                strLoaiTin_Id: "DIEM",
                iTinhTrang_Tien: -1,
                strNguoiThucHien_Id: "",
                strTuKhoa: edu.util.getValById("txtTuKhoa_TND_DG"),
            }
            main_doc.QuanLyTinNhan.getList_TinNhan(obj_TinNhan_DaGui, "", "", objRender);
        });
        /*------------------------------------------
        --Discription: [1] Action TinNhanChoGui
        -------------------------------------------*/
        $("#zone_send_tnd").delegate("#btnInit_Send", "click", function () {
            main_doc.QuanLyTinNhan.genHTML_ActionSend();
        });
        $("#action_send_tnd").delegate("#btnSend_TND", "click", function () {
            //1. notify start to send
            var obj = {
                title: "Thông báo",
                content: "Hệ thống đang gửi tin...!",
                time: 5000,
            }
            edu.system.alertTimer(obj);
            //2. khoi tao tin nhan can gui
            var obj_TinNhan_ChoGui = {
                strDoiTuong_Id: "",
                strTinhTrang_Id: 0,
                strLoaiTin_Id: "DIEM",
                iTinhTrang_Tien: 1,
                strNguoiThucHien_Id: "",
                strTuKhoa: edu.util.getValById("txtTuKhoa_TND"),
            };
            //3. gui tin nhan
            main_doc.QuanLyTinNhan.proSeqMain_Send(obj_TinNhan_ChoGui);
        });
        /*------------------------------------------
        --Discription: [1] Action TinNhanDaGui
        -------------------------------------------*/
        $(".btnClose_TNDG").click(function () {
            edu.util.toggle_overide("zone-bus-tndg-tntb", "zone_info_tndg_tnd");
        });
        $("#btnDetail_DaGui_TND").click(function () {
            edu.util.toggle_overide("zone-bus-tndg-tntb", "zone_list_tndg_tnd");
        });
        /*------------------------------------------
        --Discription: [1] Action TinNhanLoi
        -------------------------------------------*/
        $(".btnClose_TNL").click(function () {
            edu.util.toggle_overide("zone-bus-tnl-tntb", "zone_info_tnl_tnd");
        });
        $("#btnDetail_GuiLoi_TND").click(function () {
            edu.util.toggle_overide("zone-bus-tnl-tntb", "zone_list_tnl_tnd");
        });
    },
    /*------------------------------------------
    --Discription: Ham chung
    -------------------------------------------*/
    page_load: function () {
        var me = this;
        //1.interface
        edu.util.toggle_overide("zone-bus-tndg-tntb", "zone_info_tndg_tnd");
        edu.util.toggle_overide("zone-bus-tnl-tntb", "zone_info_tnl_tnd");
        //==> Code for TinhTrang_Id [0 - not send] [1- sent] [-1 - send error]
        //==> Code for iTinhTrang_Tien [1 - have money] [0 - run out of money]
        var objRender = {
            place_table_TNCG    : "tblTinNhanChoGui_TND",
            place_table_TNDG    : "tblTinNhanDaGui_TND",
            place_table_TNL     : "tblTinNhanLoi_TND",
            place_action        : "action_send_tnd",
            place_action_send   : "btnSend_TND",
            place_ask           : "zone_send_tnd",
            place_ask_action    : "btnInit_Send",
            place_total_TNKT    : "lblTong_DaKhoiTao_TND",
            place_total_TNCG    : "lblTong_TinNhanChoGui_TND",
            place_total_TNDG    : "lblTong_TinNhanDaGui_TND",
            place_total_TNL     : "lblTong_TinNhanLoi_TND",
            place_probar        : "probar_GuiTin_TND",
            place_notify        : "notify_TND"
        }

        
        var objParam_ChoGui = {
            strDoiTuong_Id      : "",
            strTinhTrang_Id     : 0,
            strLoaiTin_Id       : "DIEM",
            iTinhTrang_Tien     : 1,
            strNguoiThucHien_Id : "",
            strTuKhoa           : edu.util.getValById("txtTuKhoa_TND"),
        }
        main_doc.QuanLyTinNhan.getList_TinNhan(objParam_ChoGui, "", "", objRender);
        var obj_TinNhan_DaGui = {
            strDoiTuong_Id      : "",
            strTinhTrang_Id     : 1,
            strLoaiTin_Id       : "DIEM",
            iTinhTrang_Tien     : 1,
            strNguoiThucHien_Id : "",
            strTuKhoa           : edu.util.getValById("txtTuKhoa_TND"),
        }
        main_doc.QuanLyTinNhan.getList_TinNhan(obj_TinNhan_DaGui, "", "", objRender);
        var obj_TinNhan_Loi = {
            strDoiTuong_Id      : "",
            strTinhTrang_Id     : -1,
            strLoaiTin_Id       : "DIEM",
            iTinhTrang_Tien     : 1,
            strNguoiThucHien_Id : "",
            strTuKhoa           : edu.util.getValById("txtTuKhoa_TND"),
        }
        main_doc.QuanLyTinNhan.getList_TinNhan(obj_TinNhan_Loi, "", "", objRender);
    },

}