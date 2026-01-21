/*----------------------------------------------
--Author: nnthuong
--Phone: 
--Date of created: 11/05/2018
--Input: 
--Output:
--API URL: 
--Note:
--UCDGated by:nnthuong
--Date of uCDGated:24/04/2018
----------------------------------------------*/
function QuanLyTinNhan() { };
QuanLyTinNhan.prototype = {
    init: function () {
        var me= main_doc.QuanLyTinNhan;
        /*------------------------------------------
        --Discription: Initial system
        -------------------------------------------*/
        edu.system.page_load();
        /*------------------------------------------
        --Discription: Initial this
        -------------------------------------------*/
        $("#btnWrite_SMS").click(function () {
            me.modal_SoanTin();
        });
        $("#btnWrite_SMS_Diem").click(function () {
            me.modal_SoanTinDiem();
        });
    },

    getList_TinNhan: function (objParam, resolve, reject, objPlace_Render) {
        var me= main_doc.QuanLyTinNhan;

        me.objPlace_Render = objPlace_Render;
        //==> Code for TinhTrang_Id [0 - not send] [1- sent] [-1 - send error]
        //==> Code for iTinhTrang_Tien [1 - have money] [0 - run out of money]
        //--Edit
        var obj_list = {
            'action': 'SMS_QuanLyTinNhan/LayDanhSach',
            'versionAPI': 'v1.0',

            'strSMS_DoiTuong_Id': objParam.strDoiTuong_Id,
            'strTinhTrang_Id': objParam.strTinhTrang_Id,
            'strLoaiTin_Id': objParam.strLoaiTin_Id,
            'iChiLayKhiConTien': objParam.iTinhTrang_Tien,// 
            'strNguoiThucHien_Id': objParam.strNguoiThucHien_Id,
            'strTuKhoa': objParam.strTuKhoa,
            'pageIndex': edu.system.pageIndex_default,
            'pageSize': edu.system.pageSize_default,
        };
        //.\end check

        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var dtResutl = [];
                    var iPager = 0;
                    if (edu.util.checkValue(data.Data)) {
                        dtResutl = data.Data;
                        iPager = data.Pager;
                    }
                    //1. render
                    switch (objParam.strTinhTrang_Id) {
                        case 0:
                            me.cbGenTable_TinNhanChoGui(dtResutl, iPager, objParam.strLoaiTin_Id, objPlace_Render);
                            break;
                        case 1:
                            me.cbGenTable_TinNhanDaGui(dtResutl, iPager, objParam.strLoaiTin_Id, objPlace_Render);
                            break;
                        case -1:
                            me.cbGenTable_TinNhanLoi(dtResutl, iPager, objParam.strLoaiTin_Id, objPlace_Render);
                            break;
                        default:
                            break;

                    }
                }
                else {
                    edu.system.alert("SMS_QuanLyTinNhan/LayDanhSach: " + data.Message, "w");
                }
            },
            error: function (er) {
                edu.system.alert("SMS_QuanLyTinNhan/LayDanhSach (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_list.action,
            versionAPI: obj_list.versionAPI,
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },

    /*------------------------------------------
    --Discription: [1] Gen_HTML TinNhanChoGui/TinNhanDaGui/TinNhanDaGui
    -------------------------------------------*/
    cbGenTable_TinNhanChoGui: function (data, iPager, strLoaiTin, objPlace_Render) {
        var me= main_doc.QuanLyTinNhan;

        if (edu.util.checkValue(data)) {
            me.genHTML_AskSend(iPager);
            $("#" + objPlace_Render.place_total_TNKT).html(iPager);
        }
        else {
            $("#" + objPlace_Render.place_ask).html("Hiện tại không có tin nhắn nào cần gửi!");
        }

        var obj = {
            strDoiTuong_Id: "",
            strTinhTrang_Id: 0,
            strLoaiTin_Id: strLoaiTin,
            iTinhTrang_Tien: 1,
            strNguoiThucHien_Id: "",
            strTuKhoa: "",
        };
        //console.log("main_doc.QuanLyTinNhan.getList_TinNhan(" +
        //    JSON.stringify(obj) + ",'',''," + JSON.stringify(objPlace_Render) + ")");
        var jsonForm = {
            strTable_Id: objPlace_Render.place_table_TNCG,
            aaData: data,
            bPaginate: {
                strFuntionName: "main_doc.QuanLyTinNhan.getList_TinNhan(" +
                    JSON.stringify(obj) + ",'',''," + JSON.stringify(objPlace_Render) + ")",
                iDataRow: iPager,
            },
            bHiddenOrder: true,
            colPos: {
                left: [2],
                center: [1],
                fix: [0]
            },
            aoColumns: [
                {
                    "mRender": function (nRow, aData) {
                        return '<img src="' + edu.system.getRootPathImg("") + '" class="table-img" />';
                    }
                }
                , {
                    "mRender": function (nRow, aData) {
                        var strHoTen = edu.util.returnEmpty(aData.SMS_DOITUONG_HODEM) + " " + edu.util.returnEmpty(aData.SMS_DOITUONG_TEN);
                        var strMaSo = edu.util.returnEmpty(aData.SMS_DOITUONG_MASO);
                        var strSoDienThoai = edu.util.returnEmpty(aData.SODIENTHOAI);
                        var html = '';
                        html += '<span>' + strHoTen + '</span> (' + strMaSo + ') <br />';
                        html += '<span><i>' + strSoDienThoai + '</i></span>';
                        return html;
                    }
                }
            ]
        };
        edu.system.loadToTable_data(jsonForm);
    },
    cbGenTable_TinNhanDaGui: function (data, iPager, strLoaiTin, objPlace_Render) {
        var me = main_doc.QuanLyTinNhan;
        $("#" + objPlace_Render.place_total_TNDG).html(iPager);
        var obj = {
            strDoiTuong_Id: "",
            strTinhTrang_Id: 1,
            strLoaiTin_Id: strLoaiTin,
            iTinhTrang_Tien: 1,
            strNguoiThucHien_Id: "",
            strTuKhoa: "",
        }
        var jsonForm = {
            strTable_Id: objPlace_Render.place_table_TNDG,
            aaData: data,
            bPaginate: {
                strFuntionName: "main_doc.QuanLyTinNhan.getList_TinNhan(" +
                    JSON.stringify(obj) + ",'',''," + JSON.stringify(objPlace_Render) + ")",
                iDataRow: iPager,
            },
            sort: true,
            colPos: {
                left: [2, 4, 5],
                center: [1, 3],
                fix: [0]
            },
            aoColumns: [
                {
                    "mDataProp": "SMS_DOITUONG_MASO"
                },
                {
                    "mRender": function (nRow, aData) {
                        var strHoTen = edu.util.returnEmpty(aData.SMS_DOITUONG_HODEM) + " " + edu.util.returnEmpty(aData.SMS_DOITUONG_TEN);
                        return '<span>' + strHoTen + '</span>';
                    }
                },
                {
                    "mDataProp": "SODIENTHOAI"
                },
                {
                    "mDataProp": "TIEUDE"
                },
                {
                    "mDataProp": "NOIDUNG"
                }
            ]
        };
        edu.system.loadToTable_data(jsonForm);
        /*III. Callback*/
    },
    cbGenTable_TinNhanLoi: function (data, iPager, strLoaiTin, objPlace_Render) {
        var me = main_doc.QuanLyTinNhan;

        $("#" + objPlace_Render.place_total_TNL).html(iPager);
        var obj = {
            strDoiTuong_Id: "",
            strTinhTrang_Id: -1,
            strLoaiTin_Id: strLoaiTin,
            iTinhTrang_Tien: 1,
            strNguoiThucHien_Id: "",
            strTuKhoa: "",
        };
        var jsonForm = {
            strTable_Id: objPlace_Render.place_table_TNL,
            aaData: data,
            bPaginate: {
                strFuntionName: "main_doc.QuanLyTinNhan.getList_TinNhan(" +
                    JSON.stringify(obj) + ",'',''," + JSON.stringify(objPlace_Render) + ")",
                iDataRow: iPager,
            },
            sort: true,
            colPos: {
                left: [2, 4, 5],
                center: [1, 3],
                fix: [0]
            },
            aoColumns: [
                {
                    "mDataProp": "SMS_DOITUONG_MASO"
                },
                {
                    "mRender": function (nRow, aData) {
                        var strHoTen = edu.util.returnEmpty(aData.SMS_DOITUONG_HODEM) + " " + edu.util.returnEmpty(aData.SMS_DOITUONG_TEN);
                        return '<span>' + strHoTen + '</span>';
                    }
                },
                {
                    "mDataProp": "SODIENTHOAI"
                },
                {
                    "mDataProp": "TIEUDE"
                },
                {
                    "mDataProp": "NOIDUNG"
                },
                {
                    "mDataProp": "LYDOKHONGTHANHCONG"
                }
            ]
        };
        edu.system.loadToTable_data(jsonForm);
        /*III. Callback*/
    },
    genHTML_ActionSend: function () {
        var me = main_doc.QuanLyTinNhan;
        var html = '';
        var $place = "#" + me.objPlace_Render.place_action;
        $($place).html('');
        html += '<a class="btn btn-primary" id="' + me.objPlace_Render.place_action_send + '"><i class="fa fa-send"></i> Gửi tin</a>';
        $($place).html(html);
    },
    genHTML_AskSend: function (total) {
        var me = main_doc.QuanLyTinNhan;
        var html = '';
        $("#" + me.objPlace_Render.place_ask).html("");

        html += 'Bạn hiện có <span class="badge bg-light-blue" id="' + me.objPlace_Render.place_total_TNCG + '"> 0</span> tin nhắn đang chờ gửi, ';
        html += '<span class="color-active">';
        html += '<i>bạn có muốn gửi tin nhắn không ? </i>';
        html += '<a href="#" class="btn btn-primary btn-circle" id="' + me.objPlace_Render.place_ask_action + '"> Yes</a>';
        html += '</span>';

        $("#" + me.objPlace_Render.place_ask).html(html);
        $("#" + me.objPlace_Render.place_total_TNCG).html(total);
    },
    
    proSeqMain_Send: function (obj) {
        var me= main_doc.QuanLyTinNhan;
        var obj_list = {
            'action': 'SMS_QuanLyTinNhan/LayDanhSach',
            'versionAPI': 'v1.0',

            'strSMS_DoiTuong_Id': obj.strDoiTuong_Id,
            'strTinhTrang_Id': obj.strTinhTrang_Id,
            'strLoaiTin_Id': obj.strLoaiTin_Id,
            'iChiLayKhiConTien': obj.iTinhTrang_Tien,// 
            'strNguoiThucHien_Id': obj.strNguoiThucHien_Id,
            'strTuKhoa': obj.strTuKhoa,
            'pageIndex': 1,
            'pageSize': 100000000,
        };
        //.\end check

        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var dtResutl = [];
                    var iPager = 0;
                    if (edu.util.checkValue(data.Data)) {
                        dtResutl = data.Data;
                        iPager = data.Pager;
                    }
                    if (dtResutl.length > 0) {
                        edu.system.alert('<div id="zoneprocessTinNhan"></div>');
                        edu.system.genHTML_Progress("zoneprocessTinNhan", dtResutl.length);
                        for (var i = 0; i < dtResutl.length; i++) {
                            me.sendSMS(dtResutl[i], obj);
                        }
                    }
                }
                else {
                    edu.system.alert(data.Message, "w");
                }
            },
            error: function (er) {
                edu.system.alert("SMS_QuanLyTinNhan/LayDanhSach (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_list.action,
            versionAPI: obj_list.versionAPI,
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    sendSMS: function (aData, obj) {
        var me= main_doc.QuanLyTinNhan;
        var obj_save = {
            'action': 'SMS_QuanLyTinNhan/GuiTinTheoNguoiDung',

            'clientNo': aData.TAIKHOANGUITINNHAN,
            'clientPass': aData.MATKHAUGUITINNHAN,
            'senderName': aData.SENDERNAME,
            'phoneNumber': aData.SODIENTHOAI,
            'smsMessage': aData.NOIDUNG,
            'smsGUID': 0,
            'serviceType': 0,
            'urlService': '',
            'strSoDienThoai': aData.SODIENTHOAI,
            'strNoiDung': aData.NOIDUNG,
            'strDinhDangDuLieu': aData.DINHDANGDULIEU,
            'strLoaiTin': obj.strLoaiTin_Id,
            'strDinhDanhDuLieu': aData.DINHDANGDULIEU,
        };
        //default
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    edu.system.alert("Gửi tin thành công");
                    me.update_TinNhan(aData.ID, 1);
                }
                else {
                    me.update_TinNhan(aData.ID, -1, data.Message);
                    edu.system.alert("Gửi tin thất bại");
                    edu.system.alert(data.Message);
                }
            },
            error: function (er) {
            },
            type: "POST",
            action: obj_save.action,

            contentType: true,
            data: obj_save,
            fakedb: [
            ]
        }, false, false, false, null);
    },

    update_TinNhan: function (strId, strTinhTrang_Id, strLyDoKhongThanhCong) {
        var me= main_doc.QuanLyTinNhan;
        //--Edit
        var obj_list = {
            'action': 'SMS_QuanLyTinNhan/CapNhat',
            'versionAPI': 'v1.0',
            'strTinhTrang_Id': strTinhTrang_Id,
            'strLyDoKhongThanhCong': strLyDoKhongThanhCong,
            'strNguoiThucHien_Id': edu.system.userId,
            'strId': strId
        };

        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    
                }
                else {
                    edu.system.alert(data.Message);
                }
            },
            error: function (er) {
            },

            complete: function () {
                edu.system.start_Progress("zoneprocessTinNhan", function () {
                    document.location.reload(true);
                });
            },
            type: "POST",
            action: obj_list.action,
            versionAPI: obj_list.versionAPI,
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    
}